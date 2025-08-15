import { useState, useEffect } from "react"
import TournamentService from "../../services/TournamentService";

export default function BrowseTournaments() {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        TournamentService.getTournament()
          .then((response) => {
            const data = Array.isArray(response.data) ? response.data : [];
            setTournaments(data);
          })
          .catch((err) => {
            console.error("Failed to fetch tournaments:", err);
            setTournaments([]);
          })
          .finally(() => setLoading(false));
      }, []);


    

      return (
        <section className="card">
          <h1>TEsport</h1>
          <hr className="divider" />
    
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>SportId</th>
                  <th>Name</th>
                  <th>Season</th>
                  <th>Start Date</th>
                  <th>End Date:</th>
                  <th>Rounds</th>
                  <th>Entry Fee</th>
                  <th>Prizes</th>
                  <th>Location</th>
                  <th>Sport Name</th>
                </tr>
              </thead>
    
              <tbody>
                {/* Skeleton rows while loading OR when there’s no data */}
                {(loading || tournaments.length === 0) &&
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
                  tournaments.map((x) => (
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
    }
