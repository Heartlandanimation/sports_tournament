import {useState} from 'react';
import TournamentService from '../services/TournamentService';
import { useNavigate } from 'react-router-dom';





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
        sportId: <input type='number' onChange={(e) => setTournament({...tournament, sportId: e.target.value})}/><br/> 
        name: <input type='text' onChange={(e) => setTournament({...tournament, name: e.target.value})}/><br/> 
        season: <input type='text' onChange={(e) => setTournament({...tournament, season: e.target.value})}/><br/> 
        startDate: <input type='date' onChange={(e) => setTournament({...tournament, startDate: e.target.value})}/><br/> 
        endDate: <input type='date' onChange={(e) => setTournament({...tournament, endDate: e.target.value})}/><br/>
        numberOfRounds: <input type='number'onChange={(e) => setTournament({...tournament, numberOfRounds: e.target.value})}/><br/>
        {/* organizerId: <input type='number'onChange={(e) => setTournament({...tournament, organizerId: e.target.value})}/><br/> */}
        entryFee: <input type= 'number'onChange={(e) => setTournament({...tournament, entryFee: e.target.value})}/><br/>
        prizeDescription: <input type='text' onChange={(e) => setTournament({...tournament, prizeDescription: e.target.value})}/><br/>
        location: <input type='text' onChange={(e) => setTournament({...tournament, location: e.target.value})}/><br/>
        sportName: <input type='text' onChange={(e) => setTournament({...tournament, sportName: e.target.value})}/><br/>
        <input type='submit' value='Submit'/>
        </form>
        </>

    )
}

