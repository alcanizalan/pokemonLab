import NavBar from "../components/shared/nav-bar/nav-bar";

import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Espacio para los pokemon */}
      <div className={styles.pokemonPlaceContainer}>
        { /* Aquí tendrás todos tus pokemon */ }
        
      </div>
      <div className={styles.navBarContainer}>
        <NavBar />
      </div>
    </main>
  );
}
