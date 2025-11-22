import styles from "./loader.module.css";

function Loader() {
  return (
    <div className={styles.cont}>
      <h1 className={styles.text}>Loading, Please Wait.</h1>
    </div>
  );
}

export default Loader;
