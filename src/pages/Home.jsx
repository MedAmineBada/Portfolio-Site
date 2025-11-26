import styles from "./Home.module.css";
import Loader from "@/components/loader/loader.jsx";
import Hero from "@/components/hero/hero.jsx";
import { useState } from "react";

function Home() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme =
    localStorage.getItem("theme") || (prefersDark ? "dark" : "light");
  const [darkmode, setDarkMode] = useState(initialTheme === "dark");
  return (
    <div className={styles.body}>
      <Hero darkmode={darkmode} setDarkMode={setDarkMode} />
    </div>
  );
}
export default Home;
