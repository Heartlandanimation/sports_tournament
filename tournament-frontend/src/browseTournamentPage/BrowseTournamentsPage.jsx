import React from 'react';
import './browseTournamentPage.css'

const BrowseTournamentsPage = () => {
    return (
        <>

    {/* <header>
    <div className="header-container">
      <div id="main-heading">
        <h1>Create Account</h1>
      </div>
      <nav id="main-nav">
        <button id="menu-button" aria-label="Menu">
          <span className="icon-placeholder">Menu</span>
        </button>
      </nav>
      <div className="auth-wrapper">
        <div id="log-in">Log In</div>
        <div id="home-page">Home</div>
      </div>
    </div>
  </header> */}


<section class="card">
    <h1>TEsport</h1>
    <hr class="divider" />

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>TEAM</th>
            <th>W</th>
            <th>L</th>
            <th>WIN</th>
            <th>GB</th>
            <th>CONF</th>
          </tr>
        </thead>
        <tbody>
          
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>
        </tbody>
      </table>
    </div>
  </section>
        


        <footer>
        <div className="footer-container">
          <div className="footer-about">
            <h4>About</h4>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit aspernatur nihil quas veniam
              laboriosam laudantium tempora optio placeat quos blanditiis, quia consequuntur perferendis corrupti
              autem vel delectus, qui, ea excepturi.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam incidunt nemo accusantium nostrum enim
              delectus ad atque explicabo quam consequuntur.
            </p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Find a Team</a></li>
              <li><a href="#">Find a Tournament</a></li>
              <li><a href="#">Host a Tournament</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 OurSiteName. All rights reserved.</p>
        </div>
      </footer>


        </>
    );
};

export default BrowseTournamentsPage;