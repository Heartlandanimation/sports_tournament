import { useNavigate } from "react-router-dom";
import styles from "./HomeView.module.css";
import soccerBall from "../../assets/soccer/ball-4810612_1920.jpg";




export default function HomeView() {
  const navigate = useNavigate();
  const goTo = (sport) =>
    navigate(`/createTournament?sport=${encodeURIComponent(sport)}`);

  const tiles = [
    { label: "Soccer", sport: "Soccer" },
    { label: "Pickleball", sport: "Pickleball" },
    { label: "Esport\nMario Kart", sport: "Mario Kart" },
    { label: "Baseball", sport: "Baseball" },
    { label: "Chess", sport: "Chess" },
    { label: "Esport\nPokemon Unite", sport: "Pokemon Unite" },
  ];

  const bg = { backgroundImage: `url(${soccerBall})` };

  return (
 
    <main className={styles.main}>
      <p className={styles.tagline}>
        Browse upcoming events or start your own tournament today. Click on the
        sport or game to see available tournaments.
      </p>

      <section className={styles.sportsGrid}>
        {/* Row 1 */}
        <div className={styles.row}>
          {tiles.slice(0, 3).map((t, i) => (
            <div
              key={i}
              className={styles.box}
              style={bg}
              onClick={() => goTo(t.sport)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && goTo(t.sport)
              }
            >
              <h3 className={styles.title}>
                {t.label.includes("\n") ? (
                  <>
                    {t.label.split("\n")[0]} <br />
                    {t.label.split("\n")[1]}
                  </>
                ) : (
                  t.label
                )}
              </h3>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className={styles.row}>
          {tiles.slice(3).map((t, i) => (
            <div
              key={i + 3}
              className={styles.box}
              style={bg}
              onClick={() => goTo(t.sport)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && goTo(t.sport)
              }
            >
              <h3 className={styles.title}>
                {t.label.includes("\n") ? (
                  <>
                    {t.label.split("\n")[0]} <br />
                    {t.label.split("\n")[1]}
                  </>
                ) : (
                  t.label
                )}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}









// import soccerBall from "../../assets/soccer/ball-4810612_1920.jpg";




// export default function HomeView() {
//   return (
//     <main>
//       <p className="tagline">
//         Browse upcoming events or start your own tournament today. 
//         Click on the sport or game to see available tournaments.
//       </p>

//       <section className="sports-grid">
//         <div className="row">
//           <div
//             className="box"
//             style={{
//               backgroundImage: `url(${soccerBall})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center"
//             }}
//           >
//            <h3>Soccer</h3>
//           </div>

//           <div className="box"

//             style={{
//               backgroundImage: `url(${soccerBall})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center"
//             }}
//           >       
//         <h3>Pickleball</h3>
//           </div>



//           <div className="box"
//             style={{
//               backgroundImage: `url(${soccerBall})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center"
//             }}
//           >
//           <h3> Mario Kart</h3>
//           </div>
//         </div>




//         <div className="row">
//           <div className="box"            
//           style={{
//               backgroundImage: `url(${soccerBall})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center"
//             }}
//           >
//             <h3>Baseball</h3>
//           </div>




//           <div className="box"            
//           style={{
//               backgroundImage: `url(${soccerBall})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center"
//             }}
//           >
//             <h3>Chess</h3>
//           </div>



//           <div className="box"            
//           style={{
//               backgroundImage: `url(${soccerBall})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center"
//             }}
//           >
//             <h3> Pokemon Unite</h3>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }







// export default function HomeView() {

//   return (
//     <div>
//       <h1>Home</h1>
//       <br />
//       <p>Welcome to the home page!</p>
//     </div>
//   );
// }

//  do we need to add:
// export default HomePage;
// when putting the html in here?

// change class="box" to className="box"

// change <br> to <br />

// self closing tags need a /... img becomes img />

//import the css file... import './file path