import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const SimulatorContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ControlPanel = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const SimulationArea = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  min-height: 500px;
  position: relative;
`;

const ElementSelector = styled.select`
  width: 100%;
  padding: 0.75rem;
  margin: 0.5rem 0;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ControlGroup = styled.div`
  margin: 1.5rem 0;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #333;
  }
`;

const Slider = styled.input`
  width: 100%;
  margin: 0.5rem 0;
`;

const InfoCard = styled.div`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  padding: 1rem;
  border-radius: 10px;
  margin: 1rem 0;
  
  h4 {
    margin-bottom: 0.5rem;
  }
`;

const AtomDisplay = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const elements = {
  hydrogen: { name: 'Hydrogen', symbol: 'H', protons: 1, neutrons: 0, electrons: 1, shells: [1] },
  helium: { name: 'Helium', symbol: 'He', protons: 2, neutrons: 2, electrons: 2, shells: [2] },
  lithium: { name: 'Lithium', symbol: 'Li', protons: 3, neutrons: 4, electrons: 3, shells: [2, 1] },
  carbon: { name: 'Carbon', symbol: 'C', protons: 6, neutrons: 6, electrons: 6, shells: [2, 4] },
  nitrogen: { name: 'Nitrogen', symbol: 'N', protons: 7, neutrons: 7, electrons: 7, shells: [2, 5] },
  oxygen: { name: 'Oxygen', symbol: 'O', protons: 8, neutrons: 8, electrons: 8, shells: [2, 6] },
  sodium: { name: 'Sodium', symbol: 'Na', protons: 11, neutrons: 12, electrons: 11, shells: [2, 8, 1] },
  chlorine: { name: 'Chlorine', symbol: 'Cl', protons: 17, neutrons: 18, electrons: 17, shells: [2, 8, 7] }
};

function AtomSimulator() {
  const [selectedElement, setSelectedElement] = useState('carbon');
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);

  const element = elements[selectedElement];

  const renderNucleus = () => {
    const nucleusSize = Math.max(20, element.protons + element.neutrons);
    
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: nucleusSize,
          height: nucleusSize,
          background: 'radial-gradient(circle, #ff6b6b, #ee5a52)',
          borderRadius: '50%',
          boxShadow: '0 0 20px rgba(255, 107, 107, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '12px'
        }}
      >
        {showLabels && element.symbol}
      </motion.div>
    );
  };

  const renderElectronShells = () => {
    const shells = [];
    let electronIndex = 0;

    element.shells.forEach((electronCount, shellIndex) => {
      const radius = 60 + shellIndex * 40;
      
      // Render orbit path
      if (showOrbits) {
        shells.push(
          <motion.div
            key={`orbit-${shellIndex}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ delay: shellIndex * 0.2 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              border: '2px dashed rgba(102, 126, 234, 0.5)',
              borderRadius: '50%',
              width: radius * 2,
              height: radius * 2
            }}
          />
        );
      }

      // Render electrons in this shell
      for (let i = 0; i < electronCount; i++) {
        const angle = (i / electronCount) * 360;
        shells.push(
          <motion.div
            key={`electron-${electronIndex}`}
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 3 / animationSpeed,
              repeat: Infinity,
              ease: "linear",
              delay: (electronIndex * 0.1) / animationSpeed
            }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: radius * 2,
              height: radius * 2
            }}
          >
            <motion.div
              style={{
                position: 'absolute',
                width: 8,
                height: 8,
                background: 'radial-gradient(circle, #4ecdc4, #44a08d)',
                borderRadius: '50%',
                boxShadow: '0 0 10px rgba(78, 205, 196, 0.7)',
                top: 0,
                left: '50%',
                transform: `translateX(-50%) rotate(${angle}deg) translateY(${radius}px)`
              }}
            />
          </motion.div>
        );
        electronIndex++;
      }
    });

    return shells;
  };

  return (
    <div>
      <SimulatorContainer>
        <ControlPanel>
          <h2 style={{ marginBottom: '1.5rem', color: '#333' }}>Atom Builder</h2>
          
          <ControlGroup>
            <label>Select Element:</label>
            <ElementSelector
              value={selectedElement}
              onChange={(e) => setSelectedElement(e.target.value)}
            >
              {Object.entries(elements).map(([key, el]) => (
                <option key={key} value={key}>
                  {el.name} ({el.symbol})
                </option>
              ))}
            </ElementSelector>
          </ControlGroup>

          <ControlGroup>
            <label>Animation Speed: {animationSpeed}x</label>
            <Slider
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={animationSpeed}
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
            />
          </ControlGroup>

          <ControlGroup>
            <label>
              <input
                type="checkbox"
                checked={showOrbits}
                onChange={(e) => setShowOrbits(e.target.checked)}
                style={{ marginRight: '0.5rem' }}
              />
              Show Electron Orbits
            </label>
          </ControlGroup>

          <ControlGroup>
            <label>
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                style={{ marginRight: '0.5rem' }}
              />
              Show Labels
            </label>
          </ControlGroup>

          <InfoCard>
            <h4>{element.name} ({element.symbol})</h4>
            <p>Protons: {element.protons}</p>
            <p>Neutrons: {element.neutrons}</p>
            <p>Electrons: {element.electrons}</p>
            <p>Atomic Number: {element.protons}</p>
            <p>Mass Number: {element.protons + element.neutrons}</p>
          </InfoCard>
        </ControlPanel>

        <SimulationArea>
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
            Interactive Atom Model
          </h3>
          <AtomDisplay>
            {renderNucleus()}
            {renderElectronShells()}
          </AtomDisplay>
          
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>
              🔴 Nucleus (Protons + Neutrons) | 🔵 Electrons orbiting in shells
            </p>
          </div>
        </SimulationArea>
      </SimulatorContainer>
    </div>
  );
}

export default AtomSimulator;