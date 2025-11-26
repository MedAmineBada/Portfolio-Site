import styles from "./stars.module.css";
function Stars({ darkmode = false }) {
  return (
    <div style={{ width: "100%", overflow: "hidden" }}>
      <div className={styles.star_container}>
        <div className={darkmode ? styles.star_bg_dark : styles.star_bg}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
export default Stars;
