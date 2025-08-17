import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './BrowseTournament.module.css';
import TournamentService from '../../services/TournamentService';

const TournamentsView = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <section className={styles.pageContainer}>
      
      

      <div style={{ textAlign: 'center', margin: '0 auto' }}>
        <h1 style={{
          color: '#41B6E6',
          textAlign: 'center',
          fontSize: '2.5rem',
          marginBottom: '10px'
        }}>Our Tournaments</h1>

        <div className={styles.tournamentSubtitle}>Ready to compete? Find a tournament to join here!</div>
      </div>

      <div className="table-wrap">
        <table className={styles.tournamentsTable}>
          <thead>
            <tr style={{
              backgroundColor: '#41B6E6',
              color: 'white'
            }}>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #41B6E6'
              }}>Tournament ID</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Tournament Name</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Sport ID</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Sport</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Teams</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Start Date</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Status</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'center',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {(loading || tournaments.length === 0) &&
              Array.from({ length: 8 }).map((_, i) => (
                <tr key={`skeleton-${i}`} style={{
                  backgroundColor: i % 2 === 0 ? '#f9f9f9' : 'white'
                }}>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px',
                    borderRight: '1px solid #ddd'
                  }}></td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    backgroundColor: '#f0f0f0',
                    height: '20px'
                  }}></td>
                </tr>
              ))}
            {!loading &&
              tournaments.map((tournament, index) => (
                <tr key={tournament.tournamentId} style={{
                  backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
                  transition: 'background-color 0.2s'
                }}
                  onMouseEnter={(e) => e.target.parentNode.style.backgroundColor = '#e8f5e8'}
                  onMouseLeave={(e) => e.target.parentNode.style.backgroundColor = index % 2 === 0 ? '#f9f9f9' : 'white'}
                >
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    borderRight: '1px solid #ddd'
                  }}>{tournament.tournamentId}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    fontWeight: '500',
                    borderRight: '1px solid #ddd'
                  }}>{tournament.name}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    borderRight: '1px solid #ddd'
                  }}>{tournament.sportId}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    fontWeight: '500',
                    borderRight: '1px solid #ddd'
                  }}>{tournament.sportName}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    textAlign: 'center',
                    borderRight: '1px solid #ddd'
                  }}>{tournament.teamCount}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    borderRight: '1px solid #ddd'
                  }}>{tournament.startDate}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    borderRight: '1px solid #ddd'
                  }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      backgroundColor: tournament.status === 'Open' ? '#4CAF50' : 
                                     tournament.status === 'In Progress' ? '#FF9800' : '#f44336',
                      color: 'white'
                    }}>
                      {tournament.status}
                    </span>
                  </td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    textAlign: 'center'
                  }}>
                    {tournament.status === 'Closed' ? (
                      <span style={{
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: '#757575',
                        color: 'white'
                      }}>
                        Registration Closed
                      </span>
                    ) : (
                      <button className={styles.joinBtn}>
                        Join Tournament
                      </button>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="table-wrap">
        <table className={styles.tournamentsTable}>

        </table>
      </div>

      <div className={styles.buttonRow}>
        <Link to="/page1" className={styles.roundedBtn}>Sort by Tournament</Link>
        <Link to="/page2" className={styles.roundedBtn}>Sort by Sport</Link>
        <Link to="/page3" className={styles.roundedBtn}>Sort by Start Date</Link>
      </div>

      <div style={{ textAlign: 'center', margin: '0 auto', width: '100%' }}>
        <Link to="/teams" style={{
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
        }} 
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-5px)';
          e.target.style.boxShadow = '0 15px 40px rgba(65, 182, 230, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 10px 30px rgba(65, 182, 230, 0.4)';
        }}>
          Browse Teams
        </Link>
      </div>
      
    </section>
  );
};

export default TournamentsView;