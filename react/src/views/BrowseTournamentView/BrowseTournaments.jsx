import React, { useState, useEffect } from 'react';
import styles from './BrowseTournament.module.css';
import TournamentService from '../../services/TournamentService';

const TournamentsView = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  useEffect(() => {
    TournamentService.getTournament()
      .then((response) => {
        setTournaments(response.data || []);
      })
      .catch((error) => {
        console.error('Error fetching tournaments:', error);
        setTournaments([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const sortData = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sorted = [...tournaments].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setTournaments(sorted);
  };

  // helper to determine status
  const getStatus = (tournament) => {
    const today = new Date();
    const endDate = new Date(tournament.endDate);

    return endDate < today ? 'Complete' : 'Active';
  };

  return (
    <section className={styles.pageContainer}>
      <div style={{ textAlign: 'center', margin: '0 auto' }}>
        <h1 style={{
          color: '#41B6E6',
          textAlign: 'center',
          fontSize: '2.5rem',
          marginBottom: '10px'
        }}>Our Tournaments</h1>

        <div className={styles.tournamentSubtitle}>
          Ready to compete? Find a tournament to join here!
        </div>
      </div>

      <div className="table-wrap">
        <table className={styles.tournamentsTable}>
          <thead>
            <tr style={{
              backgroundColor: '#41B6E6',
              color: 'white'
            }}>
              <th>Tournament ID</th>
              <th>Tournament Name</th>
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
                <tr key={`skeleton-${i}`} style={{
                  backgroundColor: i % 2 === 0 ? '#f9f9f9' : 'white'
                }}>
                  {Array.from({ length: 7 }).map((_, j) => (
                    <td key={j} style={{
                      padding: '12px 8px',
                      borderBottom: '1px solid #ddd',
                      backgroundColor: '#f0f0f0',
                      height: '20px',
                      borderRight: j < 6 ? '1px solid #ddd' : 'none'
                    }}></td>
                  ))}
                </tr>
              ))}
            {!loading &&
              tournaments.map((tournament, index) => {
                const status = getStatus(tournament);

                return (
                  <tr key={tournament.tournamentId} style={{
                    backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
                    transition: 'background-color 0.2s'
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5e8'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#f9f9f9' : 'white'}
                  >
                    <td>{tournament.tournamentId}</td>
                    <td>{tournament.name}</td>
                    <td>{tournament.sportId}</td>
                    <td>{tournament.sportName}</td>
                    <td>{tournament.startDate}</td>
                    <td>{tournament.endDate}</td>
                    <td>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: status === 'Active' ? '#4CAF50' : '#f44336',
                        color: 'white'
                      }}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* Sorting buttons */}
      <div className={styles.buttonRow}>
        <button
          className={styles.roundedBtn}
          onClick={() => sortData('name')}
        >
          Sort by Tournament {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
        </button>

        <button
          className={styles.roundedBtn}
          onClick={() => sortData('sportName')}
        >
          Sort by Sport {sortConfig.key === 'sportName' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
        </button>

        <button
          className={styles.roundedBtn}
          onClick={() => sortData('startDate')}
        >
          Sort by Start Date {sortConfig.key === 'startDate' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
        </button>
      </div>

      <div style={{ textAlign: 'center', margin: '0 auto', width: '100%' }}>
        <a href="/viewTeams" className={styles.roundedBtn} style={{
          background: 'linear-gradient(135deg, #41B6E6, #2A9BD1)',
          color: 'white',
          padding: '15px 30px',
          borderRadius: '15px',
          fontSize: '2.2rem',
          fontWeight: 'bold',
          textDecoration: 'none',
          display: 'inline-block',
          marginTop: '40px',
          boxShadow: '0 10px 30px rgba(65, 182, 230, 0.4)',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          transition: 'all 0.3s ease'
        }}>
          Browse Teams
        </a>
      </div>
    </section>
  );
};

export default TournamentsView;