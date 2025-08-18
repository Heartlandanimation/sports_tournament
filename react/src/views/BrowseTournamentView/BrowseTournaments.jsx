import React, { useState, useEffect } from 'react';
import styles from './BrowseTournament.module.css';
import TournamentService from '../../services/TournamentService';
import tournamentsBackground from '../../assets/chess/chess-3791454_1280.jpg';

const TournamentsView = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  useEffect(() => {
    TournamentService.getTournament()
      .then((response) => setTournaments(response.data || []))
      .catch(() => setTournaments([]))
      .finally(() => setLoading(false));
  }, []);

  const sortData = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });

    const sorted = [...tournaments].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setTournaments(sorted);
  };

  const getStatus = (tournament) => {
    const today = new Date();
    const endDate = new Date(tournament.endDate);
    return endDate < today ? 'Complete' : 'Active';
  };

  return (
    <div className={styles.pageContainer}>
      <div
        className={styles.mainContent}
        style={{ backgroundImage: `url(${tournamentsBackground})` }}
      >
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Our Tournaments</h1>
          <div className={styles.tournamentSubtitle}>
            Ready to compete? Find a tournament to join here!
          </div>

          <table className={styles.tournamentsTable}>
            <thead>
              <tr className={styles.tableHeader}>
                <th>Tournament ID</th>
                <th>Name</th>
                <th>Sport ID</th>
                <th>Sport</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(loading || tournaments.length === 0) &&
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={`skeleton-${i}`}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} className={styles.skeletonCell}></td>
                    ))}
                  </tr>
                ))}
              {!loading &&
                tournaments.map((tournament, index) => {
                  const status = getStatus(tournament);
                  return (
                    <tr key={tournament.tournamentId}>
                      <td>{tournament.tournamentId}</td>
                      <td>{tournament.name}</td>
                      <td>{tournament.sportId}</td>
                      <td>{tournament.sportName}</td>
                      <td>{tournament.startDate}</td>
                      <td>{tournament.endDate}</td>
                      <td>
                        <span className={status === 'Active' ? styles.activeStatus : styles.inactiveStatus}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          <div className={styles.buttonRow}>
            <button className={styles.roundedBtn} onClick={() => sortData('name')}>
              Sort by Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </button>
            <button className={styles.roundedBtn} onClick={() => sortData('sportName')}>
              Sort by Sport {sortConfig.key === 'sportName' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </button>
            <button className={styles.roundedBtn} onClick={() => sortData('startDate')}>
              Sort by Start Date {sortConfig.key === 'startDate' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentsView;