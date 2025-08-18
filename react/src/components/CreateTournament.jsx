import { useState } from 'react';
import TournamentService from '../services/TournamentService';
import { useNavigate } from 'react-router-dom';
import styles from './CreateTournament.module.css';
// import sportsBackground from '../../assets/chess/sports-tools.jpg';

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
  
      if (err.response && err.response.status === 403) {
        alert('You must be an admin to create a tournament.');
      } else {
        alert('Failed to create tournament');
      }
    }
  }

  return (
    <>
    
      <div className={styles.headerContainer}>
        <div className={styles.mainHeading}></div>
      </div>
    <div className={styles.inputBox}>
      <div className={styles.topic1}>
        <h2>Create Tournament</h2>
        <p className={styles.description}>Save time with our free sports league scheduler</p>
      </div>

      <br>
      </br>
      
     

      <form onSubmit={submitForm}>
        {/* Tournament Name: free text */}
        <p className={styles.scheduler}>Tournament Name</p>
        <input
          className={styles.tournamentInput}
          type="text"
          name="name"
          value={tournament.name}
          onChange={handleChange}
          required
        />
        <br>
        </br>
   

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
        <br>
        </br>
     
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
        <br>
        </br>
     
        {/* Dates */}
        <p className={styles.scheduler}>Start date</p>
        <input
          className={styles.dropDownSchedulerDate}
          type="date"
          name="startDate"
          value={tournament.startDate}
          onChange={handleChange}
          required
        />
        <br>
        </br>
       
        <p className={styles.scheduler}>End date</p>
        <input
          className={styles.dropDownSchedulerDate}
          type="date"
          name="endDate"
          value={tournament.endDate}
          onChange={handleChange}
          required
        />
        <br>
        </br>
     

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
        <br>
        </br>
      
        {/* Entry Fee (numeric input is simpler) */}
        <p className={styles.scheduler}>Entry Fee (USD)</p>
        <input
          className={styles.dropDownSchedulerDate}
          type="number"
          name="entryFee"
          min="0"
          step="1"
          placeholder="e.g., 100"
          value={tournament.entryFee}
          onChange={handleChange}
          required
        />
        <br>
        </br>
      
        {/* Prize description */}
        <p className={styles.scheduler}>Prize description</p>
        <input
          className={styles.dropDownSchedulerDate}
          type="text"
          name="prizeDescription"
          value={tournament.prizeDescription}
          onChange={handleChange}
          placeholder="Gold medal, cash prize, trophies…"
        />

      <br>
      </br>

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

        <br>
        </br>
        <br>
        </br>
   
      
      <p className={styles.submitDesign}>Click this button to submit!</p>

      <br>
      </br>
      
        <div className={styles.createFont}>
          <button type="submit" className={styles.signUp}>Create</button>
        </div>
      </form>
      </div>
    </>
  );
}







// import { useState } from 'react';
// import TournamentService from '../services/TournamentService';
// import { useNavigate } from 'react-router-dom';
// import styles from './CreateTournament.module.css';


// const SPORT_ID_BY_NAME = {
//   Soccer: 1,
//   VolleyBall: 2,
//   Basketball: 3,
//   PickleBall: 4,
//   Chess: 5,
//   MarioKart: 6,
// };


// export default function CreateTournament() {
//   const [tournament, setTournament] = useState({
//     sportId: '',
//     name: '',
//     season: '',
//     startDate: '',
//     endDate: '',
//     numberOfRounds: '',
//     entryFee: '',
//     prizeDescription: '',
//     location: '',
//     sportName: '',
//   });
//   const navigate = useNavigate();

//   // const handleChange = (e) =>

//   //   setTournament((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   // async function submitForm(e) {
//   //   e.preventDefault();

//   //   const sportId = SPORT_ID_BY_NAME[tournament.sportName] ?? null;


//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setTournament(prev => {
//       const next = { ...prev, [name]: value };
//       if (name === 'sportName') {
//         next.sportId = SPORT_ID_BY_NAME[value] ?? '';
//       }
//       return next;
//     });
//   };

//   async function submitForm(e) {
//     e.preventDefault();

//     const payload = {
//       ...tournament,
//       sportId: tournament.sportId ? Number(tournament.sportId) : null,
//       numberOfRounds: Number(tournament.numberOfRounds),
//       entryFee: Number(tournament.entryFee),
//     };

//     try {
//       const res = await TournamentService.createTournament(payload);
//       if (res.status === 201) {
//         alert('Tournament created successfully');
//         navigate('/');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('Failed to create tournament');
//     }
//   }

//   return (
//     <>

//       <div className={styles.headerContainer}>
//         <div className={styles.mainHeading}></div>
//         </div>


//         <div className={styles.topic1}>
//           <h2>Sports schedule maker</h2>
//           <p className="description">Save time with our free sports league scheduler</p>
//         </div>
//         <br /><br /><br /><br />


//         <form onSubmit={submitForm}>
//           <p className={styles.scheduler}>Tournament Name</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="text"
//             name="name"
//             value={tournament.name}
//             onChange={handleChange}
//             required
//           />

//           <p className={styles.scheduler}>Season</p>
//           <select
//             className={styles.dropDownScheduler}
//             name="season"
//             value={tournament.season}
//             onChange={handleChange}
//             required>
//             <option value="" disabled>Select season....</option>
//             <option value="Fall">Fall</option>
//             <option value="Winter">Winter</option>
//             <option value="Spring">Spring</option>       
//             <option value="Summer">Summer</option>
//           </select>

//           <p className={styles.scheduler}>Start date</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="date"
//             name="startDate"
//             value={tournament.startDate}
//             onChange={handleChange}
//             required
//           />

//           <p className={styles.scheduler}>End date</p>
//           <input
//             className={styles.dropDownScheduler}
//             type="date"
//             name="endDate"
//             value={tournament.endDate}
//             onChange={handleChange}
//             required
//           />

//           <p className={styles.scheduler}>Rounds</p>
//           <select
//             className={styles.dropDownScheduler}
//             type="number"
//             name="numberOfRounds"
//             value={tournament.numberOfRounds}
//             onChange={handleChange}
//             required
//           >
//             <option value="select number" defaultValue>Select number of rounds....</option>
//             <option value="1">1</option>
//             <option value="2">2</option>
//             <option value="3">3</option>
//             <option value="4">4</option>
//             <option value="5">5</option>
//             <option value="6">6</option>
//           </select>

//           <p className={styles.scheduler}>Entry Fee</p>
//           <select
//             className={styles.dropDownScheduler}
//             type="number"
//             name="entryFee"
//             value={tournament.entryFee}
//             onChange={handleChange}
//             required
//           >

//             <option value="select number" defaultValue>Select amount....</option>
//             <option value="1">$100</option>
//             <option value="2">$200</option>
//             <option value="3">$300</option>
//             <option value="4">$400</option>
//             <option value="5">$500</option>
//             <option value="6">$600</option>
//             <option value="7">$700</option>
//             <option value="8">$800</option>
//             <option value="9">$900</option>
//             <option value="10">$1000</option>
//           </select>

//           <p className={styles.scheduler}>Prize description</p>
//           <select
//             className={styles.dropDownScheduler}
//             type="text"
//             name="prizeDescription"
//             value={tournament.prizeDescription}
//             onChange={handleChange}
//           >
//             <option value="select number" defaultValue>Select winners price....</option>
//             <option value="1">Gold medal</option>
//             <option value="2">Silva medal</option>
//             <option value="3">Bronze medal</option>
//             <option value="4">Cash price</option>
//           </select>


//           <p className={styles.scheduler}>Location</p>
//           <select
//             className={styles.dropDownScheduler}
//             name="location"
//             value={tournament.location}
//             onChange={handleChange}
//           >
//             <option value="" disabled>Select location...</option>
//             <option value="Columbus">Columbus</option>
//             <option value="Cincinnati">Cincinnati</option>
//             <option value="Cleveland">Cleveland</option>
//             <option value="Dayton">Dayton</option>
//             <option value="Chicago">Chicago</option>
//             <option value="Bellwood">Bellwood</option>
//             <option value="Aurora">Aurora</option>
//             <option value="Rockford">Rockford</option>
//             <option value="New York">New York</option>


//           </select>

//           <p className={styles.scheduler}>Sport Name</p>
//           <select
//             className={styles.dropDownScheduler}
//             type="text"
//             name="name"
//             value={tournament.name}
//             onChange={handleChange}
//             required
//           >
//             <option value="Select Sport" default>Select your sport.....</option>
//             <option value="Soccer">Soccer</option>
//             <option value="volleyBall">Volley Ball</option>
//             <option value="basketball">Basketball</option>
//             <option value="pickleBall">Pickle Ball</option>
//             <option value="chess">Chess</option>
//             <option value="marioKart">Mario Kart</option>
//           </select>


//           <div className="topic2">
//             <p>Click this button to submit!</p>
//             <button type="submit" className={styles.signUp}>Create</button>
//           </div>
//         </form>

      
//       </>
//       );
      
// }












// import greenTElogo from './src/greenTElogo.jpg';




// export default function CreateTournament(){

//     const[tournament, setTournament] = useState({});
//     const navigate=useNavigate();

//     function submitForm(evt) {
//         evt.preventDefault();
//         TournamentService.createTournament(tournament).then(
//             (response) => {
//                 if(response.status === 201){
//                 alert('Tournament created successfully')
//                 navigate('/');
//                 }
//             }
//         )

//     }


//     return(

//         <>
//         {JSON.stringify(tournament)}
//         <form onSubmit={submitForm}>

//         <p className={styles.scheduler}>Sport</p>
//         <select name="" className={styles.dropDownScheduler}>
//                     <option value="Select Sport" default>Select your sport.....</option>
//                     <option value="Soccer">Soccer</option>
//                     <option value="volleyBall">Volley Ball</option>
//                     <option value="basketball">Basketball</option>
//                     <option value="pickleBall">Pickle Ball</option>
//                     <option value="chess">Chess</option>
//                     <option value="marioKart">Mario Kart</option>

//                    

//                 </select>
//         name: <input type='text' onChange={(e) => setTournament({...tournament, name: e.target.value})}/><br/> 
//         <p>Season</p>
//                 <select name=""  className={styles.scheduler}>
//                     <option value="selectSeason" defaultValue>Select season....</option>
//                     <option value="fall">Fall</option>
//                     <option value="summer">Summer</option>
//                     <option value="spring">Spring</option>
//                     <option value="winter">Winter</option>

//                 </select>

//         startDate: <input type='date' onChange={(e) => setTournament({...tournament, startDate: e.target.value})}/><br/> 
//         endDate: <input type='date' onChange={(e) => setTournament({...tournament, endDate: e.target.value})}/><br/>
//         {/* organizerId: <input type='number'onChange={(e) => setTournament({...tournament, organizerId: e.target.value})}/><br/> */}
//         <p>Rounds</p>
//                 <select name="">
//                     <option value="select number" defaultValue>Select number of rounds....</option>
//                     <option value="1">1</option>
//                     <option value="2">2</option>
//                     <option value="3">3</option>
//                     <option value="4">4</option>
//                     <option value="5">5</option>
//                     <option value="6">6</option>
//                 </select>
//                 <p className>Entry Fee</p>
//                 <select name="">
//                     <option value="select number" defaultValue>Select amount....</option>
//                     <option value="1">$100</option>
//                     <option value="2">$200</option>
//                     <option value="3">$300</option>
//                     <option value="4">$400</option>
//                     <option value="5">$500</option>
//                     <option value="6">$600</option>
//                     <option value="7">$700</option>
//                     <option value="8">$800</option>
//                     <option value="9">$900</option>
//                     <option value="10">$1000</option>

//                 </select>
//                 <p>Prize description</p>

//                 <select name="">
//                     <option value="select number" defaultValue>Select winners price....</option>
//                     <option value="1">Gold medal</option>
//                     <option value="2">Silva medal</option>
//                     <option value="3">Bronze medal</option>
//                     <option value="4">Cash price</option>

//                 </select>
//                 <p>Location</p>
//                 <select name="">
//                     <option value="select number" defaultValue>Select location...</option>
//                     <option value="1">Columbus</option>
//                     <option value="2">Cincinnati</option>
//                     <option value="3">Cleveland</option>
//                     <option value="4">Dayton</option>

//                 </select>        sportName: <input type='text' onChange={(e) => setTournament({...tournament, sportName: e.target.value})}/><br/>
//         <input type='submit' value='Submit'/>
//         </form>
//         </>

//     )
// }



// import {useState} from 'react';
// import TournamentService from '../services/TournamentService';
// import { useNavigate } from 'react-router-dom';
// import styles from './SoccerPage.module.css'; // <-- your CSS module