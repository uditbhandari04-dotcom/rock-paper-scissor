import { useState } from 'react';
import React from 'react';
import  './App.css';

function App() {
  let [userScore, setUserScore] = useState(0);
  let [compScore, setCompScore] = useState(0);
  let [userMove, setUserMove] = useState("Waiting for your Move");
  let [compMove, setCompMove] = useState("Computer is Ready");
  let [result, setResult] = useState('YET TO START');
  let [winner, setWinner] = useState("Tie");
  let [history, setHistory] = useState([]);

  function reset() {
    setUserScore(0);
    setCompScore(0);
    setUserMove("Waiting for your Move");
    setCompMove("Computer is Ready");
    setResult("YET TO START");
    setWinner("Tie");
    setHistory([]);
  }

  function handleClick(e) {
    let _userMove = e;

    let moves = ['ROCK', 'PAPER', 'SCISSOR'];
    let _computerMove = moves[Math.floor(Math.random() * 3)];

    let _result = "draw";

    if (
      (_computerMove === 'PAPER' && _userMove === 'SCISSOR') ||
      (_computerMove === 'ROCK' && _userMove === 'PAPER') ||
      (_computerMove === 'SCISSOR' && _userMove === 'ROCK')
    ) {
      _result = 'win';
    } else if (
      (_userMove === 'PAPER' && _computerMove === 'SCISSOR') ||
      (_userMove === 'ROCK' && _computerMove === 'PAPER') ||
      (_userMove === 'SCISSOR' && _computerMove === 'ROCK')
    ) {
      _result = 'lose';
    }

    let newUserScore = userScore;
    let newCompScore = compScore;

    if (_result === 'win') newUserScore++;
    else if (_result === 'lose') newCompScore++;

    setUserScore(newUserScore);
    setCompScore(newCompScore);

    setUserMove(_userMove);
    setCompMove(_computerMove);
    setResult(_result.toUpperCase());

    if (newUserScore > newCompScore) {
      setWinner("User");
    } else if (newCompScore > newUserScore) {
      setWinner("Computer");
    } else {
      setWinner("Tie");
    }

    setHistory(prev => [
      ...prev,
      `Computer: ${newCompScore} | User: ${newUserScore}`
    ]);
  }

  return (
    <div>
      <h4 style={{ textAlign: 'center' }}>ROCK-------PAPER-------SCISSOR</h4>

      <h2 style={{ textAlign: 'center' }}>COMPUTER : USER</h2>
      <h2 style={{ textAlign: 'center' }}>{compMove} | {userMove}</h2>

      <h2 style={{ textAlign: 'center' }}>SCORE</h2>
      <h2 style={{ textAlign: 'center' }}>{compScore} || {userScore}</h2>

      <h5 style={{ textAlign: 'center' }}>RESULT : {result}</h5>
      <h2 style={{ textAlign: 'center' }}>Winner : {winner}</h2>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        border: '2px solid black',
        padding: '10px'
      }}>
        <button style={{ width: '100px', height: '100px' }} onClick={() => handleClick("ROCK")}>🗿</button>
        <button style={{ width: '100px', height: '100px' }} onClick={() => handleClick("PAPER")}>💵</button>
        <button style={{ width: '100px', height: '100px' }} onClick={() => handleClick("SCISSOR")}>✂️</button>
      </div>

      <button onClick={reset}>Reset</button>

      <div>
        <h3>History :</h3>
        <ol>
          {history.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default App;