import styles from "./ContactItem.module.css";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa";


function ContactItem({data: {id, name, lastName,email,phone}, deleteHandler,editHandler   , toggleSelect, isSelected }) {
  return (

    <li className={styles.item}>
    <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(id)}/>
    <p>{name} {lastName}</p>
    <p><span><MdEmail /></span>{email}</p>
    <p><span><FaPhone /></span>{phone}</p>
    <div className={styles.Buttons}>

    <button onClick={ () => deleteHandler(id)}>حذف </button>
    <button onClick={() => editHandler({ id, name, lastName, email, phone })}>ویرایش</button>
    </div>
</li>

  )
}

export default ContactItem;
