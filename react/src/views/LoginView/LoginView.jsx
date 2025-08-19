import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import AuthService from '../../services/AuthService';
import Notification from '../../components/Notification/Notification';
import { UserContext } from '../../context/UserContext';
import axios from 'axios';

import styles from './LoginView.module.css';

export default function LoginView() {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    AuthService.login({ username, password })
      .then((response) => {
        const user = response.data.user;
        const token = response.data.token;
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);
        setUser(user);
        navigate('/');
      })
      .catch((error) => {
        const message = error.response?.data?.message || 'Login failed.';
        setNotification({ type: 'error', message });
      });
  }

  return (
    <div className={styles.shell}>
      {/* Left: logo + tagline */}
      <section className={styles.leftPane}>
        <div className='LeftFlex'>
        <h1 className={styles.brand}>TESPORTS</h1>
        <p className={styles.tagline}>Tech Elevator's Premier Sports League!</p>
        </div>
      </section>

      {/* Right: login card */}
      <section className={styles.rightPane}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Log In</h2>

          <Notification
            notification={notification}
            clearNotification={() => setNotification(null)}
          />

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formControl}>
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                required
                autoFocus
                autoComplete="username"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className={styles.formControl}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                required
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className={`btn-primary ${styles.formButton}`}>
              Sign in
            </button>

            <div className={styles.linksRow}>
              <Link to="/register">Create new account</Link>
              <Link to="/forgot">Forgot password?</Link>
            </div>
          </form>
        </div>

        <p className={styles.smallHelp}>
          Create a Page for a team, league, or community.
        </p>
      </section>
    </div>
  );
}
