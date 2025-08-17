import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeamService from "../../services/TeamService";
import styles from './CreateTeam.module.css';
<<<<<<< HEAD
export default function CreateTeam() {
  const [team, setTeam] = useState({
    teamId: '',
    teamName: '',
    userId: '',
    acceptingMembers: false,
    numberOfMembers: '',
  });
  const navigate = useNavigate();
=======



// import { useState } from 'react';
// import TournamentService from '../services/TournamentService';
// import { useNavigate } from 'react-router-dom';
// import styles from './CreateTournament.module.css';
const SPORT_ID_BY_NAME = {
  Soccer: 1,
  VolleyBall: 2,
  Basketball: 3,
  PickleBall: 4,
  Chess: 5,
  MarioKart: 6,
};
export default function CreateTournament() {
  const [tournament, setTournament] = useState({
    sportId: '',          // kept in state but never rendered
    name: '',
    season: '',
    startDate: '',
    endDate: '',
    numberOfRounds: '',
    entryFee: '',
    prizeDescription: '',
    location: '',
    sportName: '',
  });
  const navigate = useNavigate();
  // Compute sportId whenever sportName changes
>>>>>>> c5a25c66efa1a56b6eb42bb93e9ddb153c922f23
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTournament(prev => {
      const next = { ...prev, [name]: value };
      if (name === 'sportName') {
        next.sportId = SPORT_ID_BY_NAME[value] ?? '';
      }
      return next;
    });
  };
<<<<<<< HEAD
  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setTeam((prev) => ({ ...prev, [name]: checked }));
  };
=======
>>>>>>> c5a25c66efa1a56b6eb42bb93e9ddb153c922f23
  async function submitForm(e) {
    e.preventDefault();
    const payload = {
      ...tournament,
      // ensure number types
      sportId: tournament.sportId ? Number(tournament.sportId) : null,
      numberOfRounds: tournament.numberOfRounds ? Number(tournament.numberOfRounds) : null,
      entryFee: tournament.entryFee ? Number(tournament.entryFee) : null,
    };
    try {
      const res = await TournamentService.createTournament(payload);
      if (res.status === 201) {
        alert('Tournament created successfully');
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to create tournament');
    }
  }
  return (
    <>
      <div className={styles.headerContainer}>
        <div className={styles.mainHeading}></div>
      </div>
      <div className={styles.topic1}>
<<<<<<< HEAD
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
=======
        <h2>Sports schedule maker</h2>
        <p className="description">Save time with our free sports league scheduler</p>
>>>>>>> c5a25c66efa1a56b6eb42bb93e9ddb153c922f23
      </div>
      <form onSubmit={submitForm}>
        {/* Tournament Name: free text */}
        <p className={styles.scheduler}>Tournament Name</p>
        <input
          className={styles.dropDownScheduler}
          type="text"
          name="name"
          value={tournament.name}
          onChange={handleChange}
          required
        />
        {/* Sport Name: select -> auto-sets sportId */}
        <p className={styles.scheduler}>Sport</p>
        <select
          className={styles.dropDownScheduler}
          name="sportName"
          value={tournament.sportName}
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
        {/* ...the rest of your fields unchanged... */}
        {/* Season */}
        <p className={styles.scheduler}>Season</p>
        <select
          className={styles.dropDownScheduler}
          name="season"
          value={tournament.season}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Select season…</option>
          <option value="Fall">Fall</option>
          <option value="Winter">Winter</option>
          <option value="Spring">Spring</option>
          <option value="Summer">Summer</option>
        </select>
        {/* Dates */}
        <p className={styles.scheduler}>Start date</p>
        <input
          className={styles.dropDownScheduler}
          type="date"
          name="startDate"
          value={tournament.startDate}
          onChange={handleChange}
          required
        />
        <p className={styles.scheduler}>End date</p>
        <input
          className={styles.dropDownScheduler}
          type="date"
          name="endDate"
          value={tournament.endDate}
          onChange={handleChange}
          required
        />
        {/* Rounds */}
        <p className={styles.scheduler}>Rounds</p>
        <select
          className={styles.dropDownScheduler}
          name="numberOfRounds"
          value={tournament.numberOfRounds}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Select number of rounds…</option>
          {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        {/* Entry Fee (numeric input is simpler) */}
        <p className={styles.scheduler}>Entry Fee (USD)</p>
        <input
          className={styles.dropDownScheduler}
          type="number"
          name="entryFee"
          min="0"
          step="1"
          placeholder="e.g., 100"
          value={tournament.entryFee}
          onChange={handleChange}
          required
        />
        {/* Prize description */}
        <p className={styles.scheduler}>Prize description</p>
        <input
          className={styles.dropDownScheduler}
          type="text"
          name="prizeDescription"
          value={tournament.prizeDescription}
          onChange={handleChange}
          placeholder="Gold medal, cash prize, trophies…"
        />
        {/* Location */}
        <p className={styles.scheduler}>Location</p>
        <select
          className={styles.dropDownScheduler}
          name="location"
          value={tournament.location}
          onChange={handleChange}
        >
          <option value="" disabled>Select location…</option>
          <option value="Columbus">Columbus</option>
          <option value="Cincinnati">Cincinnati</option>
          <option value="Cleveland">Cleveland</option>
          <option value="Dayton">Dayton</option>
          <option value="Chicago">Chicago</option>
          <option value="Bellwood">Bellwood</option>
          <option value="Aurora">Aurora</option>
          <option value="Rockford">Rockford</option>
          <option value="New York">New York</option>
        </select>
        <div className="topic2">
          <p>Click this button to submit!</p>
          <button type="submit" className={styles.signUp}>Create</button>
        </div>
      </form>
    </>
  );
}




























// export default function CreateTeam() {
//   const [team, setTeam] = useState({
//     teamId: '',
//     teamName: '',
//     userId: '',
//     acceptingMembers: false,
//     numberOfMembers: '',
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value, type } = e.target;
//     setTeam((prev) => ({
//       ...prev,
//       [name]: type === 'number' ? value : value,
//     }));
//   };

//   const handleCheckbox = (e) => {
//     const { name, checked } = e.target;
//     setTeam((prev) => ({ ...prev, [name]: checked }));
//   };

//   async function submitForm(e) {
//     e.preventDefault();


//     const payload = {
//       ...team,
//       ...(team.teamId !== '' ? { teamId: Number(team.teamId) } : {}),
//       sportId: Number(team.sportId),
//       userId: Number(team.userId),
//       numberOfMembers: Number(team.numberOfMembers),
//       acceptingMembers: Boolean(team.acceptingMembers),
//     };

//     try {
//       const res = await TeamService.createTeam(payload);
//       if (res.status === 201) {
//         alert('Team created successfully');
//         navigate('/'); // or navigate('/teams')
//       }
//     } catch (err) {
//       console.error(err);
//       alert('Failed to create team');
//     }
//   }

//   return (
//     <>
//       <div className={styles.headerContainer}>
//         <div className={styles.mainHeading}>
//           <img id="backgroundMiniLogo" src='src/assets/greenTElogobackground.png'/>
//         </div>
//       </div>

//       <div className={styles.topic1}>
//         <h2>Create a Team</h2>
//         <p className="description">Set up your team details below and start recruiting.</p>
//       </div>

//       <br />
//       <br />


//       <div className={styles.createTeamForm}>
//         <form onSubmit={submitForm}>
//           {/* Team ID (optional) */}
//           {/* <p className={styles.scheduler}>Team Id (optional)</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="number"
//             name="teamId"
//             value={team.teamId}
//             onChange={handleChange}
//             placeholder="Leave blank to auto-generate"
//           /> */}

//           {/* Sport Id */}
//           <p className={styles.scheduler}>Sport Id</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="number"
//             name="sportId"
//             value={team.sportId}
//             onChange={handleChange}
//             required
//           />

//           {/* Team Name */}
//           <p className={styles.scheduler}>Team Name</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="text"
//             name="teamName"
//             value={team.teamName}
//             onChange={handleChange}
//             required
//           />

//           {/* Creator/User Id */}
//           <p className={styles.scheduler}>User Id (Team Owner)</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="number"
//             name="userId"
//             value={team.userId}
//             onChange={handleChange}
//             required
//           />

//           {/* Accepting Members */}
//           <p className={styles.scheduler}>Accepting New Members?</p>
//           <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//             <input
//               type="checkbox"
//               name="acceptingMembers"
//               checked={team.acceptingMembers}
//               onChange={handleCheckbox}
//             />
//             Yes, we are recruiting
//           </label>

//           {/* Number of Members */}
//           <p className={styles.scheduler}>Number of Members</p>
//           <select
//             className={styles.dropDownScheduler}
//             name="numberOfMembers"
//             value={team.numberOfMembers}
//             onChange={handleChange}
//             required
//           >
//             <option value="" disabled>Select team size…</option>
//             {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
//               <option key={n} value={n}>{n}</option>
//             ))}
//           </select>

//           <div className="topic2">
//             <p>Click this button to submit!</p>
//             <button type="submit" className={styles.signUp}>Create Team</button>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// }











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