import { useState, useEffect } from "react";
import AuthService from "../../services/AuthService";

export default function ViewPlayers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AuthService.getUsers()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        setUsers(data);
      })
      .catch((err) => {
        console.error("Failed to fetch players:", err);
        setUsers([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="card">
      <h1>Players/Users</h1>
      <hr className="divider" />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>SportId</th>
              <th>User Name</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {/* Skeleton rows while loading OR when there’s no data */}
            {(loading || users.length === 0) &&
              Array.from({ length: 8 }).map((_, i) => (
                <tr key={`skeleton-${i}`}>
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
              ))}

            {!loading &&
             users.map((x) => (
                <tr key={x.userId ?? `${x.userName}-${x.firstName}`}>
                  <td>{x.sportId}</td>
                  <td>{x.userName}</td>
                  <td>{x.firstName}</td>
                  <td>{x.lastName}</td>
                  <td>{x.email}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
