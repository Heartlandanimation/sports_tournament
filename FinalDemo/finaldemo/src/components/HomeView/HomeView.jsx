import React, { useEffect, useState } from 'react';
import App from '../../App';
import { useState } from 'react';

const HomeView = () => {

const [isLoggedIn, setIsLoggedIn] = useState(false);


useEffect(() => {
  if (isLoggedIn) {
    history.push('/login');
  }
}, [isLoggedIn, history]);  


  return (
    <section className="sports-grid">
      <div className="row">
        <div className="box">
        <h1>Home Page</h1>
        <button onClick={handleLogin}>Log In</button>
          {/* Uncomment the next line to add an image */}
          {/* <img src="images/soccer.jpg" alt="Soccer Tournament" /> */}
          <h3>Soccer</h3>
        </div>

        <div className="box">
          {/* Uncomment the next line to add an image */}
          {/* <img src="images/pickleball.jpg" alt="Pickleball Tournament" /> */}
          <h3>Pickleball</h3>
        </div>

        <div className="box">
          {/* Uncomment the next line to add an image */}
          {/* <img src="images/marioKart.jpg" alt="Mario Kart Tournament" /> */}
          <h3>Esport <br /> Mario Kart</h3>
        </div>
      </div>

      <div className="row">
        <div className="box">
          {/* Uncomment the next line to add an image */}
          {/* <img src="images/baseball.jpg" alt="Baseball Tournament" /> */}
          <h3>Baseball</h3>
        </div>

        <div className="box">
          <h3>Chess</h3>
          {/* Uncomment the next line to add an image */}
          {/* <img src="images/chess.jpg" alt="Chess Tournament" /> */}
        </div>

        <div className="box">
          {/* Uncomment the next line to add an image */}
          {/* <img src="images/pokemon.jpg" alt="Pokemon Unite Tournament" /> */}
          <h3>Esport <br /> Pokemon Unite</h3>
        </div>
      </div>
    </section>
  );
};

export default Homepage;
