import Hero from "@/components/hero/hero.jsx";
import Navigation from "@/components/navbar/navbar.jsx";
import styles from "./Home.module.css";

function Home() {
  return (
    <div className={styles.body}>
      <Hero></Hero>
      <Navigation></Navigation>
    </div>
  );
}
export default Home;
