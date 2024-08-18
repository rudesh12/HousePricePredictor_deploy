import React, { useState } from 'react';
import Header from './components/Header';
import PredictionForm from './components/PredictionForm';
import PredictionResult from './components/PredictionResult';
import './styles/Header.css';
import './styles/PredictionForm.css';
import './styles/PredictionResult.css';
import './styles/App.css';

const App = () => {
  const [prediction, setPrediction] = useState(null);

  const handleFormSubmit = async (formData) => {
    try {
      const response = await fetch('https://api.render.com/deploy/srv-cr0q2v3qf0us73fdvjs0?key=on6ZN8vMAQo', {
        method: 'POST',
        mode: 'no-cors'
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setPrediction(data.prediction);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="app-container">
      <Header />
      <div className="content-container">
        <PredictionForm onSubmit={handleFormSubmit} />
        <PredictionResult prediction={prediction} />
      </div>
    </div>
  );
};

export default App;
