import styles from "./links.module.css";

export default function Links({ darkmode, isOpen, close }) {
  return (
    <div
      className={`${styles.container} ${isOpen ? styles.open : styles.closed} ${darkmode ? styles.dark : ""}`}
    >
      <div className={styles.buttons}>
        <div
          className={styles.button}
          onClick={() =>
            window.open(
              "https://www.linkedin.com/in/mohammed-amine-bada-2332252b1/",
              "_blank",
            )
          }
        >
          <h4>LinkedIn</h4>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 2048 2048"
          >
            <path
              fill="currentColor"
              d="M1024 0h1024v1024h-128V219L93 2045l-90-90L1829 128h-805V0z"
            />
          </svg>
        </div>
        <div
          className={styles.button}
          onClick={() =>
            window.open("https://github.com/MedAmineBada", "_blank")
          }
        >
          <h4>Github</h4>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 2048 2048"
          >
            <path
              fill="currentColor"
              d="M1024 0h1024v1024h-128V219L93 2045l-90-90L1829 128h-805V0z"
            />
          </svg>
        </div>
        <div
          className={styles.button}
          onClick={() =>
            window.open("https://www.instagram.com/med.a.bada/", "_blank")
          }
        >
          <h4>Instagram</h4>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 2048 2048"
          >
            <path
              fill="currentColor"
              d="M1024 0h1024v1024h-128V219L93 2045l-90-90L1829 128h-805V0z"
            />
          </svg>
        </div>
      </div>
      <div className={styles.return} onClick={close}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 512 512"
        >
          <path
            fill="currentColor"
            fill-rule="evenodd"
            d="M420.48 121.813L390.187 91.52L256 225.92L121.813 91.52L91.52 121.813L225.92 256L91.52 390.187l30.293 30.293L256 286.08l134.187 134.4l30.293-30.293L286.08 256z"
          />
        </svg>
      </div>
    </div>
  );
}
