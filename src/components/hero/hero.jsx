import styles from "./hero.module.css";
import Stars from "@/components/hero/stars/stars.jsx";
function Hero() {
  return (
    <>
      <div className={styles.hero_container}>
        <div className={styles.text}>
          <div className={styles.job}>
            <h2>Software Developer & IT Student</h2>
          </div>
          <div className={styles.greeting}>
            <h1>
              Hello! I'm <span>Mohammed</span>,<br /> Welcome to my portfolio
              site.
            </h1>
          </div>
        </div>
        <img src="src/assets/images/me1.png" alt="" />
      </div>
      <Stars></Stars>
    </>
  );
}

export default Hero;
