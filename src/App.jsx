import { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState('');

  const handleButtonClick = (value) => {
    setNumber(number + value);
  };

  const handleDelete = () => {
    setNumber(number.slice(0, -1));
  };

  const handleCall = () => {
    if (number) {
      alert(`Calling ${number}...`);
    }
  };

  const buttons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '*', '0', '#'
  ];

  return (
    <div className="phone">
      <div className="screen">
        <div className="number-display">{number}</div>
      </div>
      <div className="dial-pad">
        {buttons.map((btn) => (
          <button key={btn} className="dial-button" onClick={() => handleButtonClick(btn)}>
            {btn}
          </button>
        ))}
        <button className="dial-button call" onClick={handleCall}>
          Call
        </button>
        <button className="dial-button delete" onClick={handleDelete}>
          Del
        </button>
      </div>
    </div>
  );
}

export default App;