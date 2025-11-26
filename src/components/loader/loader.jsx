import styles from "./loader.module.css";
import Shuffle from "@/components/ui/shadcn-io/shuffle/index.jsx";

function Loader({ fadeOut, darkmode = false }) {
  return (
    <div
      className={`${fadeOut ? styles.fadeOut : ""} ${darkmode ? styles.cont_darkmode : styles.cont}`}
    >
      <Shuffle
        duration={1}
        text="Loading"
        className={"text-foreground " + styles.text}
        loop={true}
        loopDelay={1}
        stagger={0.15}
        style={{
          fontFamily: "bebas neue",
        }}
      />
    </div>
  );
}

export default Loader;
