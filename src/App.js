import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import AtomicModels from './components/AtomicModels';
import AtomSimulator from './components/AtomSimulator';
import Quiz from './components/Quiz';
import './index.css';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Header = styled.header`
  text-align: center;
  padding: 2rem 0;
  color: white;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
`;

const Navigation = styled.nav`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
  flex-wrap: wrap;
`;

const NavButton = styled.button`
  background: ${props => props.active ? 
    'linear-gradient(45deg, #764ba2, #667eea)' : 
    'rgba(255, 255, 255, 0.2)'};
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 12px 24px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    background: linear-gradient(45deg, #764ba2, #667eea);
  }
`;

const ContentArea = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

function App() {
  const [activeSection, setActiveSection] = useState('models');

  const sections = [
    { id: 'models', label: 'Atomic Models', component: AtomicModels },
    { id: 'simulator', label: 'Atom Simulator', component: AtomSimulator },
    { id: 'quiz', label: 'Test Your Knowledge', component: Quiz }
  ];

  const ActiveComponent = sections.find(s => s.id === activeSection)?.component;

  return (
    <AppContainer>
      <Header>
        <Title>⚛️ Atomic Structure Explorer</Title>
        <Subtitle>Discover the fascinating world of atoms through interactive learning</Subtitle>
      </Header>

      <Navigation>
        {sections.map(section => (
          <NavButton
            key={section.id}
            active={activeSection === section.id}
            onClick={() => setActiveSection(section.id)}
          >
            {section.label}
          </NavButton>
        ))}
      </Navigation>

      <ContentArea>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {ActiveComponent && <ActiveComponent />}
          </motion.div>
        </AnimatePresence>
      </ContentArea>
    </AppContainer>
  );
}

export default App;