<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import TeamService from '../../services/TeamService';
import styles from "./TeamView.module.css"; 


=======
// import React from 'react';
// import styles from './TeamsView.module.css'
>>>>>>> 302379b463a475602d699e42c8bb09ed55bfb71f

const TeamsView = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    TeamService.getTeams()
      .then((response) => {
        setTeams(response.data || []);
      })
      .catch((error) => {
        console.error('Error fetching teams:', error);
        setTeams([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="card">
      <h1>TEsport</h1>
      <hr className="divider" />
  
      <div style={{ textAlign: 'center', margin: '0 auto' }}>
        <h1 style={{
          color: '#41B6E6',
          textAlign: 'center',
          fontSize: '2.5rem',
          marginBottom: '10px'
        }}>Our Teams</h1>
  
      <div className={styles.teamSubtitle}>Ready to play?  Find a team to join here!</div>
      </div>
  
      <div className="table-wrap">
        <table className={styles.teamsTable}>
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
              }}>Team ID</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Team Name</th>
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
              }}>Members</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Accepting New Members</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'left',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>User ID</th>
              <th style={{
                padding: '12px 8px',
                textAlign: 'center',
                fontWeight: 'bold',
                borderBottom: '2px solid #45a049'
              }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {(loading || teams.length === 0) &&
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
              teams.map((team, index) => (
                <tr key={team.teamId} style={{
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
                  }}>{team.teamId}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    fontWeight: '500',
                    borderRight: '1px solid #ddd'
                  }}>{team.name}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    borderRight: '1px solid #ddd'
                  }}>{team.sportId}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    fontWeight: '500',
                    borderRight: '1px solid #ddd'
                  }}>{team.sportName}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    textAlign: 'center',
                    borderRight: '1px solid #ddd'
                  }}>{team.memberCount}</td>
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
                      backgroundColor: team.isAcceptingMembers ? '#4CAF50' : '#f44336',
                      color: 'white'
                    }}>
                      {team.isAcceptingMembers ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    borderRight: '1px solid #ddd'
                  }}>{team.userId}</td>
                  <td style={{
                    padding: '12px 8px',
                    borderBottom: '1px solid #ddd',
                    textAlign: 'center'
                  }}>
                    {team.memberCount >= 20 ? (
                      <span style={{
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: '#757575',
                        color: 'white'
                      }}>
                        Team Full
                      </span>
                    ) : (
                      <button style={{
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: '#2196F3',
                        color: 'white'
                         }}>
                      Join Team
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-wrap">
        <table className={styles.teamsTable}>
          
        </table>
      </div>

      <div className={styles.buttonRow}>
        <button className={styles.roundedBtn}>Button 1</button>
        <button className={styles.roundedBtn}>Button 2</button>
        <button className={styles.roundedBtn}>Button 3</button>
      </div>

      <div style={{ textAlign: 'center', margin: '0 auto', width: '100%' }}>
        <h1 style={{
          color: '#41B6E6',
          textAlign: 'center',
          fontSize: '2.5rem',
          marginBottom: '10px',
          marginTop: '40px'
        }}>Upcoming Events</h1>
      </div>

      <div className="table-wrap">
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          padding: '30px',
          minHeight: '200px',
          border: '1px solid rgba(65, 182, 230, 0.2)',
          marginTop: '20px'
        }}>
          <div style={{
            color: '#333',
            fontWeight: '600',
            textAlign: 'center',
            padding: '40px',
            fontSize: '1.2rem',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            Events will be displayed here...
          </div>
        </div>
      </div>

    </section>
  );
};
export default TeamsView;