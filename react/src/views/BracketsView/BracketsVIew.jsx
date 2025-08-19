import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./BracketsView.module.css";

export default function BracketsView() {
  const { id } = useParams(); // matches :id in your route
  const [tournament, setTournament] = useState(null);
  const [teams, setTeams] = useState([]);
  const [bracket, setBracket] = useState([
    { id: 1, team: "" },
    { id: 2, team: "" },
    { id: 3, team: "" },
    { id: 4, team: "" },
    { id: 5, team: "" },
    { id: 6, team: "" },
    { id: 7, team: "" },
    { id: 8, team: "" },
  ]);

  // Fetch teams once
  useEffect(() => {
    axios
      .get("http://localhost:9000/team")
      .then((res) => {
        console.log("Teams from API:", res.data);
        setTeams(res.data);
      })
      .catch((err) => console.error("Error fetching teams:", err));
  }, []);

  // Fetch tournament by ID
  useEffect(() => {
    if (!id) return; // safety check
    axios
      .get(`http://localhost:9000/tournament/${id}`)
      .then((res) => {
        console.log("Tournament from API:", res.data);
        setTournament(res.data);
      })
      .catch((err) => console.error("Error fetching tournament:", err));
  }, [id]);

  const handleChange = (slotId, value) => {
    setBracket((prev) =>
      prev.map((slot) =>
        slot.id === slotId ? { ...slot, team: value } : slot
      )
    );
  };

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.heading}>
        {tournament ? tournament.name : "Loading tournament..."}
      </h1>

      <div className={styles.bracket}>

        <div className={styles.firstRoundLeft}>
          {/* map */}
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
        </div>

        {/* <div className={styles.secondRoundLeft}>
          <select className={styles.select}></select>
          <select className={styles.select}></select>
        </div> */}

        <div className={styles.thirdRoundLeft}>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
        </div>



          <div className={styles.fourthRoundLeft}>
            <select className={styles.select}>
              {teams.map((team) => (
                <option key={team.teamId} value={team.teamId}>
                  {team.teamName}
                </option>
              ))}
            </select>
          </div>

        <div className={styles.winner}>
                      <select className={styles.select}>
              {teams.map((team) => (
                <option key={team.teamId} value={team.teamId}>
                  {team.teamName}
                </option>
              ))}
            </select>
        </div>

        <div className={styles.fourthRoundRight}>
            <select className={styles.select}>
              {teams.map((team) => (
                <option key={team.teamId} value={team.teamId}>
                  {team.teamName}
                </option>
              ))}
            </select>
          </div>

        <div className={styles.firstRoundRight}>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
        </div>

        {/* <div className={styles.secondRoundRight}>
          <select className={styles.select}></select>
          <select className={styles.select}></select>
        </div> */}

        <div className={styles.thirdRoundRight}>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
          <select className={styles.select}>
            {teams.map((team) => (
              <option key={team.teamId} value={team.teamId}>
                {team.teamName}
              </option>
            ))}
          </select>
        </div>


        {/* {bracket.map((slot) => (
          <div key={slot.id} className={styles.bracketSlot}>
            <label className={styles.label}>Match Slot {slot.id}</label>
            <select
              value={slot.team}
              onChange={(e) => handleChange(slot.id, e.target.value)}
              className={styles.select}
            >
              <option value="">-- Select Team --</option>
              {teams.map((team) => (
                <option key={team.teamId} value={team.teamId}>
                  {team.teamName}
                </option>
              ))}
            </select>
          </div>
        ))} */}
      </div>
    </div>
  );
}