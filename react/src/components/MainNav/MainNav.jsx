import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
// import CreateTournament from '../CreateTournament';
import logo from "../../assets/greenTElogo.jpg"; 
import styles from '../../components/MainNav/MainNav.module.css';


export default function MainNav() {
  const { user } = useContext(UserContext);

  return (


    <nav id="main-nav" className="nav-link">
    {/* Logo */}
    <div className="logo-container">
      <NavLink to="/">
        <img src={logo} alt="TESport Logo" className="logo" />
      </NavLink>
    </div>


    {/* <nav id="main-nav" className="nav-list"> */}
      {/* Home */}

      <div className="nav-link">
        <NavLink to="/"> Home </NavLink>
      </div>

      <div className="nav-link">
        <NavLink to="register"> Create an account </NavLink>
      </div>

      <div className="nav-link">
        <NavLink to="createTeam"> Create Team</NavLink>
      </div>


      <div className='nav-link'>
        <NavLink to="createTournament"> Create Tournament</NavLink>
      </div>

      <div className='nav-link'>
        <NavLink to="browseTournaments">Browse Tournaments</NavLink>
      </div>

      <div className='nav-link'>
        <NavLink to="browseUsers">Browse Players</NavLink>
      </div>

      <div className='nav-link'>
        <NavLink to="viewTeams">Browse Teams</NavLink>
      </div>

      <div className='nav-link'>
        <NavLink to="joinTeam">Join Teams</NavLink>
      </div>

      <div className='nav-link'>
        <NavLink to="joinTournament">Join Tournament</NavLink>
      </div>






      {/* Profile - Login - Log-out */}
      {user ? (
        <>
          <div className="nav-link">
            <NavLink to="/userProfile">
              Profile
            </NavLink>
          </div>
          <div className="nav-link">
            <Link to="/logout">
              Logout
            </Link>
          </div>
        </>
      ) : (
        <div className="nav-link">
          <NavLink to="/login">
            Login
          </NavLink>
        </div>
      )}




    </nav>
  );
}
