import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeamService from "../../services/TeamService";
import styles from './CreateTeam.module.css'
import logo from 'src/assets/greenTElogobackground.png';


export default function CreateTeam() {
  const [team, setTeam] = useState({
    teamName: '',
    sportName: '',
    acceptingMembers: false,
    numberOfMembers: '',
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeam((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setTeam((prev) => ({ ...prev, [name]: checked }));
  };
  async function submitForm(e) {
    e.preventDefault();
      const payload = {
        teamName: team.teamName,
        sportName: team.sportName,
        numberOfMembers: Number(team.numberOfMembers),
        acceptingMembers: Boolean(team.acceptingMembers),
      };
    ;
    try {
      const res = await TeamService.createTeam(payload);
      if (res.status === 201) {
        alert('Team created successfully');
        useNavigate('/teams')
      }
    } catch (err) {
      console.error(err);
      alert('Failed to create team');
    }
  }
  return (
    <>
      <div className={styles.headerContainer}>
        <div className={styles.mainHeading}>
        <img id="backgroundMiniLogo" src={logo} alt="Team Logo" />
        </div>
      </div>
      <div className={styles.topic1}>
        <h2>Create a Team</h2>
        <p className="description">Set up your team details below and start recruiting.</p>
      </div>
      <br />
      <br />
      <div className={styles.createTeamForm}>
  <form onSubmit={submitForm} className={styles.formWrap}>
    <div className={styles.field}>
      <p className={styles.label}>Sport</p>
      <select
        className={styles.input}
        type="text"
        name="sportName"
        value={team.sportName}
        onChange={handleChange}
        required
      >
      <option value="" disabled>Select your sport…</option>
      <option value="Soccer">Soccer</option>
      <option value="VolleyBall">Volley Ball</option>
      <option value="Basketball">Basketball</option>
      <option value="PickleBall">Pickle Ball</option>
      <option value="Chess">Chess</option>
      <option value="MarioKart">Mario Kart</option>
    </select>

    </div>
    <div className={styles.field}>
      <p className={styles.label}>Team Name</p>
      <input
        className={styles.input}
        type="text"
        name="teamName"
        value={team.teamName}
        onChange={handleChange}
        required
      />
    </div>
  
    <div className={styles.field}>
      <p className={styles.label}>Accepting New Members?</p>
      <label className={styles.checkboxRow}>
        <input
          type="checkbox"
          name="acceptingMembers"
          checked={team.acceptingMembers}
          onChange={handleCheckbox}
        />
        <span>Yes, we are recruiting</span>
      </label>
    </div>
    <div className={styles.field}>
      <p className={styles.label}>Number of Members</p>
      <select
        className={styles.input}
        name="numberOfMembers"
        value={team.numberOfMembers}
        onChange={handleChange}
        required
      
      >
        <option value="" disabled>Select team size…</option>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
    </div>
    <div className={styles.actions}>
      <button type="submit" className={styles.signUp}>Create Team</button>
    </div>
        </form>
      </div>
    </>
  );
}
