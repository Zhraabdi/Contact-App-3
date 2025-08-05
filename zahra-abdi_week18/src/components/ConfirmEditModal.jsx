import styles from "./Modal.module.css";

function ConfirmEditModal({ onConfirm, onCancel }) {
  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalBox}>
        <p>آیا از ذخیره تغییرات مطمئن هستید؟</p>
        <div className={styles.modalButtons}>
        <button onClick={onConfirm}>بله</button>
        <button onClick={onCancel}>خیر</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmEditModal;

