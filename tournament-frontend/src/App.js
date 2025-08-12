import logo from './logo.svg';
import './App.css';
import React from 'react';
import CreateTournament from './CreateTournament';
import Register from './RegisterMember';
import Login from './LoginMember';
import HomePage from './HomePage/HomePage';
import SoccerPage from './CreateTournamentPage/SoccerPage';
import RegisterUser from './RegisterUserPage/RegisterUser';

function App() {












  return (
    <div className="App">
      <HomePage/>
      <SoccerPage/>
      <RegisterUser/>
      {/* below this line is shit tom made */}

      <Register/>
      <Login/>
      <CreateTournament />
    </div>
  );
}

export default App;
