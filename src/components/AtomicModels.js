import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const ModelsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ModelSelector = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const ModelButton = styled.button`
  width: 100%;
  padding: 1rem;
  margin: 0.5rem 0;
  border: 2px solid ${(props) => (props.active ? "#667eea" : "#ddd")};
  background: ${(props) =>
    props.active ? "linear-gradient(45deg, #667eea, #764ba2)" : "white"};
  color: ${(props) => (props.active ? "white" : "#333")};
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const VisualizationArea = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const AtomContainer = styled.div`
  position: relative;
  width: 300px;
  height: 300px;
  margin: 2rem 0;
`;

const Nucleus = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: ${(props) => props.size || 20}px;
  height: ${(props) => props.size || 20}px;
  background: radial-gradient(circle, #ff6b6b, #ee5a52);
  border-radius: 50%;
  box-shadow: 0 0 20px rgba(255, 107, 107, 0.5);
`;

const Orbit = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 2px dashed rgba(102, 126, 234, 0.3);
  border-radius: 50%;
  width: ${(props) => props.radius * 2}px;
  height: ${(props) => props.radius * 2}px;
`;

const Electron = styled(motion.div)`
  position: absolute;
  width: 8px;
  height: 8px;
  background: radial-gradient(circle, #4ecdc4, #44a08d);
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(78, 205, 196, 0.7);
`;

const ModelDescription = styled.div`
  text-align: center;
  max-width: 500px;

  h3 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.5rem;
  }

  p {
    color: #666;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const models = {
  dalton: {
    name: "Dalton's Atomic Model (1803)",
    description:
      "Atoms are indivisible solid spheres. Each element consists of identical atoms that differ from atoms of other elements.",
    features: [
      "Atoms are indivisible",
      "All atoms of an element are identical",
      "Atoms combine in simple ratios",
    ],
  },
  thomson: {
    name: "Thomson's Plum Pudding Model (1904)",
    description:
      "Atoms consist of a positively charged sphere with negatively charged electrons embedded within it, like plums in a pudding.",
    features: [
      "Positive sphere with embedded electrons",
      "Electrons distributed throughout",
      "First model to include electrons",
    ],
  },
  rutherford: {
    name: "Rutherford's Nuclear Model (1911)",
    description:
      "Atoms have a small, dense, positively charged nucleus at the center with electrons orbiting around it.",
    features: [
      "Dense central nucleus",
      "Electrons orbit the nucleus",
      "Mostly empty space",
    ],
  },
  bohr: {
    name: "Bohr's Atomic Model (1913)",
    description:
      "Electrons orbit the nucleus in fixed energy levels or shells. Electrons can jump between these levels by absorbing or emitting energy.",
    features: [
      "Fixed electron orbits",
      "Quantized energy levels",
      "Explains atomic spectra",
    ],
  },
};

function AtomicModels() {
  const [selectedModel, setSelectedModel] = useState("bohr");

  const renderAtomVisualization = () => {
    switch (selectedModel) {
      case "dalton":
        return (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              width: 100,
              height: 100,
              background: "radial-gradient(circle, #667eea, #764ba2)",
              borderRadius: "50%",
              boxShadow: "0 0 30px rgba(102, 126, 234, 0.5)",
            }}
          />
        );

      case "thomson":
        return (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              width: 150,
              height: 150,
              background:
                "radial-gradient(circle, rgba(255, 107, 107, 0.3), rgba(255, 107, 107, 0.1))",
              borderRadius: "50%",
              position: "relative",
              border: "3px solid rgba(255, 107, 107, 0.5)",
            }}
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                style={{
                  position: "absolute",
                  width: 8,
                  height: 8,
                  background: "radial-gradient(circle, #4ecdc4, #44a08d)",
                  borderRadius: "50%",
                  top: `${20 + Math.random() * 60}%`,
                  left: `${20 + Math.random() * 60}%`,
                  boxShadow: "0 0 8px rgba(78, 205, 196, 0.7)",
                }}
              />
            ))}
          </motion.div>
        );

      case "rutherford":
        return (
          <AtomContainer>
            <Nucleus size={15} />
            {[...Array(3)].map((_, i) => (
              <Orbit key={i} radius={60 + i * 40} />
            ))}
            {[...Array(6)].map((_, i) => {
              const radius = 60 + (i % 3) * 40;
              const angle = i * 60 * (Math.PI / 180);
              return (
                <motion.div
                  key={i}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: radius * 2,
                    height: radius * 2,
                  }}
                >
                  <Electron
                    style={{
                      top: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  />
                </motion.div>
              );
            })}
          </AtomContainer>
        );

      case "bohr":
        return (
          <AtomContainer>
            <Nucleus size={20} />
            {[1, 2, 3].map((shell, i) => (
              <Orbit key={shell} radius={50 + i * 35} />
            ))}
            {[
              { shell: 1, electrons: 2, radius: 50 },
              { shell: 2, electrons: 8, radius: 85 },
              { shell: 3, electrons: 1, radius: 120 },
            ].map(({ shell, electrons, radius }) =>
              [...Array(electrons)].map((_, i) => (
                <motion.div
                  key={`${shell}-${i}`}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 2 + shell * 0.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: (i / electrons) * (2 + shell * 0.5),
                  }}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: radius * 2,
                    height: radius * 2,
                  }}
                >
                  <Electron
                    style={{
                      top: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  />
                </motion.div>
              ))
            )}
          </AtomContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <ModelsContainer>
        <ModelSelector>
          <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>
            Historical Atomic Models
          </h2>
          {Object.entries(models).map(([key, model]) => (
            <ModelButton
              key={key}
              active={selectedModel === key}
              onClick={() => setSelectedModel(key)}
            >
              {model.name}
            </ModelButton>
          ))}
        </ModelSelector>

        <VisualizationArea>
          {renderAtomVisualization()}
          <ModelDescription>
            <h3>{models[selectedModel].name}</h3>
            <p>{models[selectedModel].description}</p>
            <div>
              <strong>Key Features:</strong>
              <ul style={{ textAlign: "left", marginTop: "0.5rem" }}>
                {models[selectedModel].features.map((feature, i) => (
                  <li key={i} style={{ margin: "0.25rem 0" }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </ModelDescription>
        </VisualizationArea>
      </ModelsContainer>
    </div>
  );
}

export default AtomicModels;
