
import inputs from "../constants/inputs.js";
import styles from "./Modal.module.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import contactSchema from "../utils/validationSchema";

function EditModal({ contact, onSave, onCancel }) {
  if (!contact) return null;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: contact.name,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
    },
    resolver: yupResolver(contactSchema),
  });

  const submitHandler = (data) => {
    onSave(data);
    reset();
  };

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.editModalBox}>
        <h3>ویرایش مخاطب</h3>

        <form onSubmit={handleSubmit(submitHandler)}>
          {inputs.map((input, index) => (
            <div className={styles["box-input"]} key={index}>
              <input
                type={input.type}
                placeholder={input.placeholder}
                {...register(input.name)}
              />
              <span className={styles.error}>
                {errors[input.name]?.message || "‎"}
              </span>
            </div>
          ))}

          <div className={styles.modalButtons}>
            <button type="submit">ذخیره تغییرات</button>
            <button type="button" onClick={onCancel}>
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;


