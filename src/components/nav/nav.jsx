import styles from "./nav.module.css";
import MediaQuery from "react-responsive";
import Links from "./links/links.jsx";
import { useState } from "react";
export default function Navigation({
  darkmode = false,
  setDarkMode = {},
  role,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Links
        darkmode={darkmode}
        isOpen={open}
        close={() => setOpen(false)}
      ></Links>
      <div className={`${styles.container} ${darkmode ? styles.dark : ""}`}>
        <div className={styles.logo}>
          <div
            className={styles.img}
            onClick={() => {
              location.href = "/";
            }}
          >
            <img src="/logo_w.png" alt="logo" />
          </div>
          <div>
            <MediaQuery maxWidth={385}>
              <h1>Mohammed Bada</h1>
            </MediaQuery>
            <MediaQuery minWidth={385.5}>
              <h1>Mohammed Amine Bada</h1>
            </MediaQuery>
            <h2>{role}</h2>
          </div>
        </div>
        <div className={styles.right}>
          <div
            onClick={() => {
              if (darkmode) {
                localStorage.setItem("theme", "light");
              } else {
                localStorage.setItem("theme", "dark");
              }
              setDarkMode(!darkmode);
            }}
            className={styles.switch}
          >
            <h2>{darkmode ? "Light Theme" : "Dark Theme"}</h2>
          </div>
          <div className={styles.nav} onClick={() => setOpen(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M13.293 3.96a4.771 4.771 0 1 1 6.747 6.747l-3.03 3.03l-1.415-1.413l3.03-3.031a2.771 2.771 0 1 0-3.918-3.92l-3.031 3.031l-1.414-1.414l3.03-3.03Zm2.12 6.04l-5.415 5.414L8.584 14l5.414-5.414L15.413 10Zm-7.01 1.676l-3.03 3.031a2.771 2.771 0 1 0 3.92 3.92l3.03-3.031l1.414 1.414l-3.03 3.03a4.771 4.771 0 1 1-6.748-6.747l3.03-3.03l1.415 1.413Z"
              />
            </svg>
            <h2>Links</h2>
          </div>
        </div>
      </div>
    </>
  );
}
