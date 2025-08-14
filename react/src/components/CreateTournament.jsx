import {useState} from 'react';
import TournamentService from '../services/TournamentService';
import { useNavigate } from 'react-router-dom';
import styles from './CreateTournament.module.css';




export default function CreateTournament(){

    const[tournament, setTournament] = useState({});
    const navigate=useNavigate();

    function submitForm(evt) {
        evt.preventDefault();
        TournamentService.createTournament(tournament).then(
            (response) => {
                if(response.status === 201){
                alert('Tournament created successfully')
                navigate('/');
                }
            }
        )

    }


    return(

        <>
        {JSON.stringify(tournament)}
        <form onSubmit={submitForm}>

        <p className={styles.scheduler}>Sport</p>
        <select name="" className={styles.dropDownScheduler}>
                    <option value="Select Sport" default>Select your sport.....</option>
                    <option value="Soccer">Soccer</option>
                    <option value="volleyBall">Volley Ball</option>
                    <option value="basketball">Basketball</option>
                    <option value="pickleBall">Pickle Ball</option>
                    <option value="chess">Chess</option>
                    <option value="marioKart">Mario Kart</option>

                    {/* <div class="dropDownScheduler">Select your sport...</div> */}

                </select>
        name: <input type='text' onChange={(e) => setTournament({...tournament, name: e.target.value})}/><br/> 
        <p>Season</p>
                <select name=""  className={styles.scheduler}>
                    <option value="selectSeason" defaultValue>Select season....</option>
                    <option value="fall">Fall</option>
                    <option value="summer">Summer</option>
                    <option value="spring">Spring</option>
                    <option value="winter">Winter</option>

                </select>

        startDate: <input type='date' onChange={(e) => setTournament({...tournament, startDate: e.target.value})}/><br/> 
        endDate: <input type='date' onChange={(e) => setTournament({...tournament, endDate: e.target.value})}/><br/>
        {/* organizerId: <input type='number'onChange={(e) => setTournament({...tournament, organizerId: e.target.value})}/><br/> */}
        <p>Rounds</p>
                <select name="">
                    <option value="select number" defaultValue>Select number of rounds....</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                </select>
                <p className>Entry Fee</p>
                <select name="">
                    <option value="select number" defaultValue>Select amount....</option>
                    <option value="1">$100</option>
                    <option value="2">$200</option>
                    <option value="3">$300</option>
                    <option value="4">$400</option>
                    <option value="5">$500</option>
                    <option value="6">$600</option>
                    <option value="7">$700</option>
                    <option value="8">$800</option>
                    <option value="9">$900</option>
                    <option value="10">$1000</option>

                </select>
                <p>Prize description</p>

                <select name="">
                    <option value="select number" defaultValue>Select winners price....</option>
                    <option value="1">Gold medal</option>
                    <option value="2">Silva medal</option>
                    <option value="3">Bronze medal</option>
                    <option value="4">Cash price</option>
                    
                </select>
                <p>Location</p>
                <select name="">
                    <option value="select number" defaultValue>Select location...</option>
                    <option value="1">Columbus</option>
                    <option value="2">Cincinnati</option>
                    <option value="3">Cleveland</option>
                    <option value="4">Dayton</option>
                    
                </select>        sportName: <input type='text' onChange={(e) => setTournament({...tournament, sportName: e.target.value})}/><br/>
        <input type='submit' value='Submit'/>
        </form>
        </>

    )
}

