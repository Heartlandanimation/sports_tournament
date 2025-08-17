import React, { useState, useEffect } from 'react';
import TeamService from '../../services/TeamService';
import styles from "./TeamView.module.css";
import { Link } from 'react-router-dom';




const TeamsView = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState({
    column: null,
    ascending: true
  });

  const sortTeams = (column) => {
    const ascending = sortOrder.column === column ? !sortOrder.ascending : true;
  
    const sortedTeams = [...teams].sort((a, b) => {
      if (a[column] < b[column]) return ascending ? -1 : 1;
      if (a[column] > b[column]) return ascending ? 1 : -1;
      return 0;
    });
  
    setTeams(sortedTeams);
    setSortOrder({ column, ascending });
  };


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
    <section className={styles.pageContainer}>
      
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
                  }}>{team.teamName}</td>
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
                  }}>{team.numberOfMembers}</td>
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
                      <button className={styles.joinBtn}>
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
  <button onClick={() => sortTeams('teamId')} className={styles.roundedBtn}>
    Sort by Team {sortOrder.column === 'teamId' ? (sortOrder.ascending ? '↑' : '↓') : ''}
  </button>
  <button onClick={() => sortTeams('sportName')} className={styles.roundedBtn}>
    Sort by Sport {sortOrder.column === 'sportName' ? (sortOrder.ascending ? '↑' : '↓') : ''}
  </button>
  <button onClick={() => sortTeams('numberOfMembers')} className={styles.roundedBtn}>
    Sort by Number of Players {sortOrder.column === 'numberOfMembers' ? (sortOrder.ascending ? '↑' : '↓') : ''}
  </button>
</div>


<div style={{ textAlign: 'center', margin: '0 auto', width: '100%' }}>
  <Link to="/browseTournaments" style={{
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
    e.target.style.boxShadow = '0 10px px rgba(65, 182, 230, 0.4)';
  }}>
    Upcoming Events
  </Link>
</div>
    
    </section>
  );
};
export default TeamsView;