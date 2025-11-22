import styles from "./loader.module.css";
import { Spinner } from "react-bootstrap";
import Shuffle from "@/components/ui/shadcn-io/shuffle/index.jsx";

function Loader() {
  return (
    <div className={styles.cont}>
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
      {/*<h1 className={styles.text}>Loading, Please Wait.</h1>*/}
    </div>
  );
}

export default Loader;
