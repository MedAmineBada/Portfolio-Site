import styles from "./hero.module.css";
import Stars from "@/components/hero/stars/stars.jsx";
function Hero() {
  return (
    <>
      <div className={styles.hero_container}>
        <div className={styles.hero_content}>
          <div className={styles.text}>
            <h1>Mohammed Amine Bada</h1>
          </div>
          <div className={styles.image}>
            <img src="src/assets/images/me1.png" alt="" />
          </div>
        </div>
        <Stars></Stars>
      </div>
    </>
  );
}

export default Hero;
