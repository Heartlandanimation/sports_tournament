import React from 'react';
import './style.css';

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-about">
          <h4>About</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit aspernatur nihil quas veniam
            laboriosam laudantium tempora optio placeat quos blanditiis, quia consequuntur perferendis corrupti
            autem vel delectus, qui, ea excepturi.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam incidunt nemo accusantium nostrum enim
            delectus ad atque explicabo quam consequuntur.</p>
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
  );
}

export default Footer;
