import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeamService from "../../services/TeamService";
import styles from './CreateTeam.module.css';


const SPORT_MAP = {
  Soccer: "1",
  "Volley Ball": "2",
  Basketball: "3",
  "Pickle Ball": "4",
  Chess: "5",
  "Mario Kart": "6"
};

export default function CreateTeam() {
  const [team, setTeam] = useState({
    teamName: '',
    sportName: '',
    acceptingMembers: false,
    numberOfMembers: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeam((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setTeam((prev) => ({ ...prev, [name]: checked }));
  };

  const submitForm = async (e) => {
    e.preventDefault();

    const payload = {
      teamName: team.teamName,
      sportId: SPORT_MAP[team.sportName],       // send ID, not name
      numberOfMembers: team.numberOfMembers.toString(), // backend expects string
      acceptingMembers: team.acceptingMembers.toString(), // backend expects string
    };

    try {
      const res = await TeamService.createTeam(payload); // ensure this posts to /team/register
      if (res.status === 201) {
        alert('Team created successfully');
        navigate('/'); // or navigate('/teams')
      }
    } catch (err) {
      console.error(err);
      alert('Failed to create team');
    }
  };

  return (
    <div className={styles.teamBody}>
      <div className={styles.pageInner}>
        <form onSubmit={submitForm} className={styles.formWrap}>
          <h2 className={styles.cardTitle}>Create Team</h2>

          <div className={styles.field}>
            <p className={styles.label}>Sport</p>
            <select className={styles.input} name="sportName" value={team.sportName}
              onChange={handleChange} required>
              <option value="" disabled>Select your sport…</option>
              {Object.keys(SPORT_MAP).map((sport) => (
                <option key={sport} value={sport}>{sport}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <p className={styles.label}>Team Name</p>
            <input className={styles.input} type="text" name="teamName"
              value={team.teamName} onChange={handleChange} required />
          </div>

          <div className={styles.field}>
            <p className={styles.label}>Accepting New Members?</p>
            <label className={styles.checkboxRow}>
              <input type="checkbox" name="acceptingMembers"
                checked={team.acceptingMembers} onChange={handleCheckbox} />
              <span>Yes, we are recruiting</span>
            </label>
          </div>

          <div className={styles.field}>
            <p className={styles.label}>Number of Members</p>
            <select className={styles.input} name="numberOfMembers"
              value={team.numberOfMembers} onChange={handleChange} required>
              <option value="" disabled>Select team size…</option>
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <div className={styles.actionsButton}>
            <button type="submit" className={styles.primaryBtn}>Create Team</button>
          </div>
        </form>
      </div>

    </div>
  );
}