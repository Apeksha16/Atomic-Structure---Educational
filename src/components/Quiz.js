import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const QuizContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const QuizCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const Question = styled.h3`
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
  line-height: 1.4;
`;

const OptionButton = styled.button`
  width: 100%;
  padding: 1rem;
  margin: 0.5rem 0;
  border: 2px solid ${props => 
    props.selected ? '#667eea' : 
    props.correct ? '#4CAF50' : 
    props.incorrect ? '#f44336' : '#ddd'};
  background: ${props => 
    props.selected ? 'rgba(102, 126, 234, 0.1)' : 
    props.correct ? 'rgba(76, 175, 80, 0.1)' : 
    props.incorrect ? 'rgba(244, 67, 54, 0.1)' : 'white'};
  color: ${props => 
    props.correct ? '#4CAF50' : 
    props.incorrect ? '#f44336' : '#333'};
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  text-align: left;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  &:disabled {
    cursor: not-allowed;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  margin: 1rem 0;
  overflow: hidden;
`;

const Progress = styled(motion.div)`
  height: 100%;
  background: linear-gradient(45deg, #667eea, #764ba2);
  border-radius: 4px;
`;

const ScoreCard = styled.div`
  text-align: center;
  padding: 2rem;
  
  h2 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 2rem;
  }
  
  .score {
    font-size: 3rem;
    font-weight: bold;
    color: #667eea;
    margin: 1rem 0;
  }
  
  .message {
    font-size: 1.2rem;
    color: #666;
    margin-bottom: 2rem;
  }
`;

const RestartButton = styled.button`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

const questions = [
  {
    id: 1,
    question: "Who proposed the first atomic theory?",
    options: ["John Dalton", "J.J. Thomson", "Ernest Rutherford", "Niels Bohr"],
    correct: 0,
    explanation: "John Dalton proposed the first atomic theory in 1803, suggesting that atoms are indivisible solid spheres."
  },
  {
    id: 2,
    question: "What did Thomson's 'plum pudding' model suggest?",
    options: [
      "Atoms have a nucleus at the center",
      "Electrons orbit in fixed shells",
      "Electrons are embedded in a positive sphere",
      "Atoms are indivisible"
    ],
    correct: 2,
    explanation: "Thomson's model suggested that electrons were embedded within a positively charged sphere, like plums in a pudding."
  },
  {
    id: 3,
    question: "What did Rutherford's gold foil experiment prove?",
    options: [
      "Atoms are mostly empty space",
      "Electrons have fixed orbits",
      "Atoms are indivisible",
      "Electrons are negatively charged"
    ],
    correct: 0,
    explanation: "Rutherford's experiment showed that most alpha particles passed through the gold foil, proving atoms are mostly empty space with a dense nucleus."
  },
  {
    id: 4,
    question: "According to Bohr's model, electrons:",
    options: [
      "Move randomly around the nucleus",
      "Orbit in fixed energy levels",
      "Are embedded in the nucleus",
      "Don't exist in atoms"
    ],
    correct: 1,
    explanation: "Bohr proposed that electrons orbit the nucleus in fixed energy levels or shells, and can jump between these levels."
  },
  {
    id: 5,
    question: "What determines the atomic number of an element?",
    options: [
      "Number of neutrons",
      "Number of electrons",
      "Number of protons",
      "Total mass of the atom"
    ],
    correct: 2,
    explanation: "The atomic number is determined by the number of protons in the nucleus, which defines the element's identity."
  },
  {
    id: 6,
    question: "In a neutral atom, the number of protons equals the number of:",
    options: ["Neutrons", "Electrons", "Nucleons", "Isotopes"],
    correct: 1,
    explanation: "In a neutral atom, the positive charge of protons is balanced by an equal number of negatively charged electrons."
  },
  {
    id: 7,
    question: "What are isotopes?",
    options: [
      "Atoms with different numbers of protons",
      "Atoms with different numbers of electrons",
      "Atoms with different numbers of neutrons",
      "Atoms with different atomic numbers"
    ],
    correct: 2,
    explanation: "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons."
  },
  {
    id: 8,
    question: "The maximum number of electrons in the first shell (K shell) is:",
    options: ["2", "8", "18", "32"],
    correct: 0,
    explanation: "The first electron shell (K shell) can hold a maximum of 2 electrons."
  },
  {
    id: 9,
    question: "Which scientist discovered the electron?",
    options: ["John Dalton", "J.J. Thomson", "Ernest Rutherford", "Niels Bohr"],
    correct: 1,
    explanation: "J.J. Thomson discovered the electron in 1897 through his cathode ray tube experiments, leading to his 'plum pudding' model."
  },
  {
    id: 10,
    question: "What is the mass number of an atom?",
    options: [
      "Number of protons only",
      "Number of electrons only", 
      "Number of protons + neutrons",
      "Number of neutrons only"
    ],
    correct: 2,
    explanation: "The mass number is the total number of protons and neutrons in the nucleus of an atom, as these particles contribute most of the atom's mass."
  }
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (optionIndex) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(optionIndex);
    setShowResult(true);
    
    const isCorrect = optionIndex === questions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setAnswers([...answers, { questionId: questions[currentQuestion].id, selected: optionIndex, correct: isCorrect }]);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return "Excellent! You have a great understanding of atomic structure! 🎉";
    if (percentage >= 60) return "Good job! You're on the right track. Review the concepts you missed. 👍";
    if (percentage >= 40) return "Not bad! Keep studying to improve your understanding. 📚";
    return "Keep practicing! Review the atomic models and try again. 💪";
  };

  if (quizCompleted) {
    return (
      <QuizContainer>
        <QuizCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ScoreCard>
            <h2>Quiz Complete!</h2>
            <div className="score">{score}/{questions.length}</div>
            <div className="message">{getScoreMessage()}</div>
            <RestartButton onClick={restartQuiz}>
              Take Quiz Again
            </RestartButton>
          </ScoreCard>
        </QuizCard>
      </QuizContainer>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <QuizContainer>
      <QuizCard
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ color: '#333', margin: 0 }}>Question {currentQuestion + 1} of {questions.length}</h2>
          <span style={{ color: '#666', fontSize: '1.1rem', fontWeight: 'bold' }}>
            Score: {score}/{currentQuestion + (showResult ? 1 : 0)}
          </span>
        </div>
        
        <ProgressBar>
          <Progress
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </ProgressBar>

        <Question>{question.question}</Question>

        <div>
          {question.options.map((option, index) => (
            <OptionButton
              key={index}
              onClick={() => handleAnswerSelect(index)}
              selected={selectedAnswer === index}
              correct={showResult && index === question.correct}
              incorrect={showResult && selectedAnswer === index && index !== question.correct}
              disabled={showResult}
            >
              {String.fromCharCode(65 + index)}. {option}
            </OptionButton>
          ))}
        </div>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: selectedAnswer === question.correct ? 
                  'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)',
                borderRadius: '10px',
                border: `2px solid ${selectedAnswer === question.correct ? '#4CAF50' : '#f44336'}`
              }}
            >
              <p style={{ 
                color: selectedAnswer === question.correct ? '#4CAF50' : '#f44336',
                fontWeight: 'bold',
                marginBottom: '0.5rem'
              }}>
                {selectedAnswer === question.correct ? '✅ Correct!' : '❌ Incorrect!'}
              </p>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                {question.explanation}
              </p>
              <RestartButton onClick={nextQuestion}>
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'}
              </RestartButton>
            </motion.div>
          )}
        </AnimatePresence>
      </QuizCard>
    </QuizContainer>
  );
}

export default Quiz;