
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeamService from "../../services/TeamService";
import styles from './CreateTeam.module.css';



export default function CreateTeam() {
  const [team, setTeam] = useState({
    teamId: '',
    teamName: '',
    userId: '',
    acceptingMembers: false,
    numberOfMembers: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setTeam((prev) => ({
      ...prev,
      [name]: type === 'number' ? value : value,
    }));
  };

  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setTeam((prev) => ({ ...prev, [name]: checked }));
  };

  async function submitForm(e) {
    e.preventDefault();


    const payload = {
      ...team,
      ...(team.teamId !== '' ? { teamId: Number(team.teamId) } : {}),
      sportId: Number(team.sportId),
      userId: Number(team.userId),
      numberOfMembers: Number(team.numberOfMembers),
      acceptingMembers: Boolean(team.acceptingMembers),
    };

    try {
      const res = await TeamService.createTeam(payload);
      if (res.status === 201) {
        alert('Team created successfully');
        navigate('/'); // or navigate('/teams')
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
          <img id="backgroundMiniLogo" src='src/assets/greenTElogobackground.png'/>
        </div>
      </div>

      <div className={styles.topic1}>
        <h2>Create a Team</h2>
        <p className="description">Set up your team details below and start recruiting.</p>
      </div>

      <br />
      <br />
      <br />
      <br />
      <div className={styles.createTeamForm}>
        <form onSubmit={submitForm}>
          {/* Team ID (optional) */}
          <p className={styles.scheduler}>Team Id (optional)</p>
          <input
            className={styles.dropDownScheduler}
            type="number"
            name="teamId"
            value={team.teamId}
            onChange={handleChange}
            placeholder="Leave blank to auto-generate"
          />

          {/* Sport Id */}
          <p className={styles.scheduler}>Sport Id</p>
          <input
            className={styles.dropDownScheduler}
            type="number"
            name="sportId"
            value={team.sportId}
            onChange={handleChange}
            required
          />

          {/* Team Name */}
          <p className={styles.scheduler}>Team Name</p>
          <input
            className={styles.dropDownScheduler}
            type="text"
            name="teamName"
            value={team.teamName}
            onChange={handleChange}
            required
          />

          {/* Creator/User Id */}
          <p className={styles.scheduler}>User Id (Team Owner)</p>
          <input
            className={styles.dropDownScheduler}
            type="number"
            name="userId"
            value={team.userId}
            onChange={handleChange}
            required
          />

          {/* Accepting Members */}
          <p className={styles.scheduler}>Accepting New Members?</p>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="checkbox"
              name="acceptingMembers"
              checked={team.acceptingMembers}
              onChange={handleCheckbox}
            />
            Yes, we are recruiting
          </label>

          {/* Number of Members */}
          <p className={styles.scheduler}>Number of Members</p>
          <select
            className={styles.dropDownScheduler}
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

          <div className="topic2">
            <p>Click this button to submit!</p>
            <button type="submit" className={styles.signUp}>Create Team</button>
          </div>
        </form>
      </div>
    </>
  );
}











// import React from 'react';

// const CreateTeamView = () => {
//     return (
//         <div>
//             <h1>Create Team</h1>
//             <form>
//                 <div>
//                     <label htmlFor="teamName">Team Name:</label>
//                     <input type="text" id="teamName" name="teamName" required />
//                 </div>
//                 <div>
//                     <label htmlFor="teamMembers">Team Members:</label>
//                     <input type="text" id="teamMembers" name="teamMembers" required />
//                 </div>
//                 <button type="submit">Create Team</button>
//             </form>
//         </div>
//     );
// };

// export default CreateTeamView;