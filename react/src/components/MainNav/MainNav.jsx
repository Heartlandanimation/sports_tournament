import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
// import CreateTournament from '../CreateTournament';

export default function MainNav() {
  const { user } = useContext(UserContext);

  return (
    <nav id="main-nav" className="nav-list">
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
        <NavLink to="browsePlayers">Browse Players</NavLink>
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
