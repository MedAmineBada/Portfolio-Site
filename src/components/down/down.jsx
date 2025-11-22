import styles from "./down.module.css";

function Down({ message }) {
  return (
    <div className={styles.cont}>
      <h1 className={styles.text}>{message}</h1>
    </div>
  );
}

export default Down;
