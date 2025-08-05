import styles from "./Modal.module.css";

function Modal({ onConfirm, onCancel, message }) {
  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalBox}>
        <p>{message}</p>
        <div className={styles.modalButtons}>
        <button onClick={onConfirm}>تأیید</button>
        <button onClick={onCancel}>انصراف</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;


