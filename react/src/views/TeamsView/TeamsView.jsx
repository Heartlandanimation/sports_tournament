// import React from 'react';
// import styles from './TeamsView.module.css'

const TeamsView = () => {
    return (
        <section className="card">
          <h1>TEsport</h1>
          <hr className="divider" />

        
        <div>
            <h1>Our Teams</h1>
            <h2>Teams View</h2>
            <p>Ready to play? Find a team to join here!</p>
        </div>

        <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>TeamId</th>
              <th>Name</th>
              <th>SportId</th>
              <th>Sport</th>
              <th>Accepting New Members</th>
              <th>Number of Members</th>
              <th>UserId</th>              
            </tr>
          </thead>

          <tbody>
            {/* Skeleton rows while loading OR when there’s no data */}
            {(loading || teams.length === 0) &&
                  Array.from({ length: 8 }).map((_, i) => (
                    <tr key={`skeleton-${i}`}>
                      <td />
                      <td />
                      <td />
                      <td />
                      <td />
                      <td />
                      <td />
                      <td />
                      <td />
                      <td />
                    </tr>
                  ))}

            {!loading &&
                  teams.map((x) => (
                    <tr key={x.tournamentId ?? `${x.name}-${x.startDate}`}>
                      <td>{x.sportId}</td>
                      <td>{x.name}</td>
                      <td>{x.season}</td>
                      <td>{x.startDate}</td>
                      <td>{x.endDate}</td>
                      <td>{x.numberOfRounds}</td>
                      <td>{x.entryFee}</td>
                      <td>{x.prizeDescription}</td>
                      <td>{x.location}</td>
                      <td>{x.sportName}</td>
                    </tr>
                  ))}
            


          </tbody>
        </table>
        </div>
        </section>



    );
};

export default TeamsView;