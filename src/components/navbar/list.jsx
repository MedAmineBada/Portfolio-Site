import { Modal } from "react-bootstrap";
import styles from "./list.module.css";

export default function DropList({ show, hide }) {
  return (
    <Modal show={show} onHide={hide} centered data-bs-theme="dark">
      <Modal.Header closeButton className={styles.header}></Modal.Header>
      <Modal.Body className={styles.body}>list</Modal.Body>
    </Modal>
  );
}
