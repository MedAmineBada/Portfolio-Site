import styles from "./navbar.module.css";
import DropList from "@/components/navbar/list.jsx";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <DropList show={isOpen} hide={() => setIsOpen(false)}></DropList>
      <div className={styles.container}>
        <div className={styles.abt}>
          <a onClick={() => setIsOpen(true)}>About me</a>
        </div>
        <div>
          <a target="_blank" href={import.meta.env.VITE_GITHUB_URL}>
            Portfolio
          </a>
        </div>
        <div>
          <a>Contact</a>
        </div>
      </div>
    </>
  );
}
