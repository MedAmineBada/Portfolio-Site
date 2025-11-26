import styles from "./hero.module.css";
import Navigation from "@/components/nav/nav.jsx";
import Stars from "@/components/hero/stars/stars.jsx";

function Hero({ darkmode = false, setDarkMode = {} }) {
  return (
    <>
      <div className={darkmode ? styles.container_dark : styles.container}>
        <Navigation
          role="Software Developer & IT Student"
          darkmode={darkmode}
          setDarkMode={setDarkMode}
        />
        <div className={styles.stars}>
          <Stars darkmode={darkmode}></Stars>
        </div>
      </div>
    </>
  );
}

export default Hero;
