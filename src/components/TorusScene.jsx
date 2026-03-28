import React from 'react';
import './TorusScene.css';

const TorusScene = () => {
  return (
    <div className="torus-scene-container">
      <div className="torus-wrapper">
        {/* Left Torus - Magenta */}
        <div className="torus-group left">
          <div className="torus magenta">
            <div className="torus-ring"></div>
          </div>
        </div>

        {/* Center Torus - Cyan */}
        <div className="torus-group center">
          <div className="torus cyan">
            <div className="torus-ring"></div>
          </div>
        </div>

        {/* Right Torus - Golden Yellow */}
        <div className="torus-group right">
          <div className="torus golden">
            <div className="torus-ring"></div>
          </div>
        </div>

        {/* Orbitals/Light effects */}
        <div className="orbital orbital-1"></div>
        <div className="orbital orbital-2"></div>
        <div className="orbital orbital-3"></div>
      </div>
    </div>
  );
};

export default TorusScene;

