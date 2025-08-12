import { useState } from "react";
import './CreateTournament.css';


function CreateTournament() {
  const [formData, setFormData] = useState({
    sportId: '',
    name: '',
    season: '',
    startDate: '',
    endDate: '',
    numberOfRounds: '',
    entryFee: '',
    prizeDescription: '',
    location: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      sportId: Number(formData.sportId),
      name: formData.name,
      season: formData.season,
      startDate: formData.startDate,
      endDate: formData.endDate,
      numberOfRounds: Number(formData.numberOfRounds),
      entryFee: Number(formData.entryFee),
      prizeDescription: formData.prizeDescription,
      location: formData.location
    };

    try {
      // ✅ Get token from localStorage
      const token = localStorage.getItem('jwtToken');
      if (!token) {
        throw new Error('You must be logged in as an admin to create a tournament.');
      }

      const response = await fetch('http://localhost:9000/tournament', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`  // ✅ Add token here
        },
        body: JSON.stringify(dataToSend)
      });
    
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create tournament: ${response.status} ${errorText}`);
      }
    
      const result = await response.json();
      setMessage(`Tournament created with ID: ${result.tournamentId}`);
    } catch (error) {
      setMessage('Error: ' + error.message);
    }
  }

  return (
    <div>
      <h2>Create Tournament</h2>
      <form onSubmit={handleSubmit}>

        <div>
        <input name="sportId" placeholder="Sport ID" value={formData.sportId} onChange={handleChange} required />
        </div>

        <div>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        </div>

        <div>
          <input name="season" placeholder="Season" value={formData.season} onChange={handleChange} />
        </div>

        <div> 
          <input type="date" name="startDate" placeholder="Start Date" value={formData.startDate} onChange={handleChange} required />
        </div>

        <div>
        <input type="date" name="endDate" placeholder="End Date" value={formData.endDate} onChange={handleChange} required />
        </div>


        <div>
        <input name="numberOfRounds" placeholder="Number of Rounds" value={formData.numberOfRounds} onChange={handleChange} />
        </div>


        <div>
          <input name="entryFee" placeholder="Entry Fee" value={formData.entryFee} onChange={handleChange} />
        </div>


        <div>
          <input name="prizeDescription" placeholder="Prize Description" value={formData.prizeDescription} onChange={handleChange} />
        </div>
  

        <div>
          <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
        </div>


        <div>
          <button type="submit">Create</button>
        </div>

      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default CreateTournament;