import logo from './logo.svg';
import './App.css';
import React from 'react';
import Register from './RegisterMember';
import Login from './LoginMember';
import HomePage from './HomePage/HomePage';
import RegisterUser from './RegisterUserPage/RegisterUser';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from './loginpage/LoginPage';
import CreateTournament from './CreateTournamentPage/CreateTournament';
import BrowseTournamentsPage from './browseTournamentPage/BrowseTournamentsPage';

function App() {

  return (


      <Router>
        <Routes>



          <Route path="/homepage" element={<HomePage />} />
          <Route path="/CreateTournament" element={<CreateTournament />} />
          <Route path='/registerUser' element={<RegisterUser/>} />
          <Route path='/Login' element={<LoginPage/>} />
          <Route path='/BrowseTournamentsPage' element={<BrowseTournamentsPage/>}/>







        </Routes>
      </Router>








    
// // Stuff that is old
//     <div className="App">
//       <HomePage/>
//       <SoccerPage/>
//       <RegisterUser/>
//       {/* below this line is shit tom made */}

      // <Register/>
      // <Login/>
      // <CreateTournament />
    // </div>
  );
}

export default App;
