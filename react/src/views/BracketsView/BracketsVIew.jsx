import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./BracketsView.module.css";

export default function BracketsView() {
  const { id } = useParams();
  const [tournament, setTournament] = useState(null);
  const [teams, setTeams] = useState([]);

  // Round states
  const [round1Left, setRound1Left] = useState(["", "", "", ""]);
  const [round1Right, setRound1Right] = useState(["", "", "", ""]);
  const [round2Left, setRound2Left] = useState(["", ""]);
  const [round2Right, setRound2Right] = useState(["", ""]);
  const [finals, setFinals] = useState(["", ""]);
  const [champion, setChampion] = useState("");

  useEffect(() => {
    axios.get("http://localhost:9000/team")
      .then(res => setTeams(res.data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (!id) return;
    axios.get(`http://localhost:9000/tournament/${id}`)
      .then(res => setTournament(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (setter, index, value, round) => {
    if (round.includes(value)) return; // prevent duplicates in same round
    const copy = [...round];
    copy[index] = value;
    setter(copy);
  };

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.teamId === teamId);
    return team ? team.teamName : "";
  };

  const getMatchOptions = (teamIds) => {
    return teamIds
      .map(id => teams.find(t => t.teamId === id))
      .filter(Boolean);
  };

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.heading}>
        {tournament ? tournament.name : "Loading tournament..."}
      </h1>

      <div className={styles.bracket}>

        {/* First Round Left */}
        <div className={styles.firstRoundLeft}>
          {round1Left.map((teamId, i) => (
            <select
              key={i}
              className={styles.select}
              value={teamId}
              onChange={e => handleChange(setRound1Left, i, e.target.value, round1Left)}
            >
              <option value="">-- Select Team --</option>
              {teams.filter(t => !round1Left.includes(t.teamId) || t.teamId === teamId)
                .map(t => (
                  <option key={t.teamId} value={t.teamId}>{t.teamName}</option>
                ))}
            </select>
          ))}
        </div>

        {/* First Round Right */}
        <div className={styles.firstRoundRight}>
          {round1Right.map((teamId, i) => (
            <select
              key={i}
              className={styles.select}
              value={teamId}
              onChange={e => handleChange(setRound1Right, i, e.target.value, round1Right)}
            >
              <option value="">-- Select Team --</option>
              {teams.filter(t => !round1Right.includes(t.teamId) || t.teamId === teamId)
                .map(t => (
                  <option key={t.teamId} value={t.teamId}>{t.teamName}</option>
                ))}
            </select>
          ))}
        </div>

        {/* Second Round Left */}
        <div className={styles.secondRoundLeft}>
          {round2Left.map((teamId, i) => {
            const matchTeams = getMatchOptions([round1Left[i*2], round1Left[i*2+1]]);
            return (
              <select
                key={i}
                className={styles.select}
                value={teamId}
                onChange={e => setRound2Left(prev => {
                  const copy = [...prev]; copy[i] = e.target.value; return copy;
                })}
              >
                <option value="">-- Select Winner --</option>
                {matchTeams.map(t => (
                  <option key={t.teamId} value={t.teamId}>{t.teamName}</option>
                ))}
              </select>
            );
          })}
        </div>

        {/* Second Round Right */}
        <div className={styles.secondRoundRight}>
          {round2Right.map((teamId, i) => {
            const matchTeams = getMatchOptions([round1Right[i*2], round1Right[i*2+1]]);
            return (
              <select
                key={i}
                className={styles.select}
                value={teamId}
                onChange={e => setRound2Right(prev => {
                  const copy = [...prev]; copy[i] = e.target.value; return copy;
                })}
              >
                <option value="">-- Select Winner --</option>
                {matchTeams.map(t => (
                  <option key={t.teamId} value={t.teamId}>{t.teamName}</option>
                ))}
              </select>
            );
          })}
        </div>

        {/* Finals */}
        <div className={styles.finals}>
          {finals.map((teamId, i) => {
            const matchTeams = getMatchOptions([round2Left[i], round2Right[i]]);
            return (
              <select
                key={i}
                className={styles.select}
                value={teamId}
                onChange={e => setFinals(prev => {
                  const copy = [...prev]; copy[i] = e.target.value; return copy;
                })}
              >
                <option value="">-- Select Finalist --</option>
                {matchTeams.map(t => (
                  <option key={t.teamId} value={t.teamId}>{t.teamName}</option>
                ))}
              </select>
            );
          })}
        </div>

        {/* Champion */}
        <div className={styles.winner}>
          <select
            className={styles.select}
            value={champion}
            onChange={e => setChampion(e.target.value)}
          >
            <option value="">-- Select Champion --</option>
            {getMatchOptions(finals).map(t => (
              <option key={t.teamId} value={t.teamId}>{t.teamName}</option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
}