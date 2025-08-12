import React from 'react';
import styles from './RegisterUser.css';

const CreateAccountPage = () => {
  return (
    <>
      <header>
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
      </header>

      <main>
        <section className="container1">
          <div>
            <nav id="credentials-nav">
              <h1>User Info</h1>

              {/* Example image commented out */}
              {/* <div>
                <img
                  id="pickle-ball"
                  src="src/assets/images/asphalt-tennis-court-5354328_1280.jpg"
                  alt="Pickle Ball Court"
                />
              </div> */}

              <div>
                <label htmlFor="first-name">First Name:</label>
                <input type="text" id="first-name" name="first-name" required />
              </div>
              <div>
                <label htmlFor="last-name">Last Name:</label>
                <input type="text" id="last-name" name="last-name" required />
              </div>

              <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
              </div>

              {/* Another example image commented out */}
              {/* <div>
                <img
                  id="soccer-kick"
                  src="src/assets/images/soccer-1678992_1280.jpg"
                  alt="Soccer Kick"
                />
              </div> */}
            </nav>
          </div>

          <nav id="personal-nav">
            <div>
              <form>
                <label htmlFor="nationality">Nationality: </label>
                <select id="nationality" name="nationality" required>
                  <option value="Unselected">None Selected</option>
                  <option value="white">White</option>
                  <option value="black">Black</option>
                  <option value="asian">Asian</option>
                  <option value="latino">Latino</option>
                </select>
              </form>
            </div>

            <div>
              <label htmlFor="date-of-birth">Date of Birth:</label>
              <input type="date" id="date-of-birth" name="date-of-birth" />
            </div>

            <div>
              <label htmlFor="favorite-sport">Favorite Sport:</label>
              <select id="favorite-sport" name="favorite-sport" required>
                <option value="Unselected">None Selected</option>
                <option value="soccer">Soccer</option>
                <option value="pickleball">PickleBall</option>
                <option value="volleyball">Volleyball</option>
                <option value="basketball">Basketball</option>
              </select>
            </div>

            <div>
              <label htmlFor="gender">Gender:</label>
              <select id="gender" name="gender" required>
                <option value="Unselected">None Selected</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="confirmation">I confirm the information is correct:</label>
              <input id="confirmation" name="confirmation" type="checkbox" required />
            </div>

            <div>
              <button type="submit">Submit</button>
            </div>
          </nav>
        </section>
      </main>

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

export default CreateAccountPage;