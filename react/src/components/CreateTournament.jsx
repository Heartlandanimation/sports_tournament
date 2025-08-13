import {useState} from 'react';
import TournamentService from '../services/TournamentService';
import { useNavigate } from 'react-router-dom';





export default function CreateTournament(){

    const[tournament, setTournament] = useState({});
    const navigate=useNavigate();

    function submitForm(evt) {
        evt.preventDefault();
        TournamentService.CreateTournament(tournament).then(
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
        <form onSubmit={submitForm}>
        sports id: <input type='number' onChange={(e) => setTournament({...tournament, sportId: e.target.value})}/><br/> 
        name: <input type='text' onChange={(e) => setTournament({...tournament, name: e.target.value})}/><br/> 
        start: <input type='date' onChange={(e) => setTournament({...tournament, start: e.target.value})}/><br/> 
        end: <input type='date' onChange={(e) => setTournament({...tournament, end: e.target.value})}/><br/>
        rounds: <input type='number'onChange={(e) => setTournament({...tournament, round: e.target.value})}/><br/>
        fee: <input type= 'number'onChange={(e) => setTournament({...tournament, fee: e.target.value})}/><br/>
        prize: <input type='text' onChange={(e) => setTournament({...tournament, prize: e.target.value})}/><br/>
        location: <input type='text' onChange={(e) => setTournament({...tournament, location: e.target.value})}/><br/>
        sportsName: <input type='text' onChange={(e) => setTournament({...tournament, sportsName: e.target.value})}/><br/>
        <input type='submit' value='Submit'/>
        </form>
        </>

    )
}

