import React from 'react';

const PredictionResult = ({ prediction }) => {
  return (
    <div className="prediction-result">
      <h2>Predicted Price: {prediction}</h2>
    </div>
  );
};

export default PredictionResult;
