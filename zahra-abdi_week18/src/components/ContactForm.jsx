import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import contactSchema from "../utils/validationSchema";
import inputs from "../constants/inputs.js";
import styles from "./ContactForm.module.css";

function ContactForm({ defaultValues = {}, onSubmit, onCancel, submitLabel = "ثبت" }) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues
  });

  useEffect(() => {
    if (defaultValues) {
      for (let key in defaultValues) {
        setValue(key, defaultValues[key]);
      }
    }
  }, [defaultValues, setValue]);

  const submitHandler = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(submitHandler)}>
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
      <div className={styles.buttons}>
        <button type="submit">{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel}>انصراف</button>}
      </div>
    </form>
  );
}

export default ContactForm;
