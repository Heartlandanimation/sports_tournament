import { useNavigate } from "react-router-dom";
import styles from "./HomeView.module.css";
import soccerBall from "../../assets/soccer/KamalSoccer.png";
import pickleballImage from "../../assets/pickelball/venti-views-UfnsQzOGLu8-unsplash.jpg";
import marioKartImage from "../../assets/mario kart/nintendo-switch-2154437_1920.jpg";
import basketballImage from "../../assets/basketball/womenBasketball.png";
import chessImage from "../../assets/chess/pexels-tkirkgoz-11887251.jpg";
import volleyballImage from "../../assets/volleyball/beach-volleyball-6483905_1920.jpg";


export default function HomeView() {
  const navigate = useNavigate();
  const goTo = (sport) =>
    navigate(`/createTournament?sport=${encodeURIComponent(sport)}`);

  const tiles = [
    { label: "Soccer", sport: "Soccer", image: soccerBall },
    { label: "Pickleball", sport: "Pickleball", image: pickleballImage },
    { label: "Esport\nMario Kart", sport: "Mario Kart", image: marioKartImage },
    { label: "Basketball", sport: "Basketball", image: basketballImage },
    { label: "Chess", sport: "Chess", image: chessImage },
    { label: "Volleyball", sport: "Volleyball", image: volleyballImage },
  ];



  return (
 
    <main className={styles.main}>
    <h1 className={styles.headline}>Where competition meets community!</h1>
    <div className={styles.tagline}>
  <div>Browse upcoming events </div>
  <div>Start your own tournament today!</div>
  <div>Click on the sport or game to see available tournaments</div>
</div>

      <section className={styles.sportsGrid}>
        {/* Row 1 */}
        <div className={styles.row}>
          {tiles.slice(0, 3).map((t, i) => (
            <div
              key={i}
              className={styles.box}
              style={{ backgroundImage: `url(${t.image})` }}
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
              style={{ backgroundImage: `url(${t.image})` }}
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