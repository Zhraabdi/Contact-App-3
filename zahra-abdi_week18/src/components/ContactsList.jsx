import ContactItem from "./ContactItem.jsx";
import styles from "./ContactsList.module.css";

function ContactsList({contacts, deleteHandler,editHandler , toggleSelect, selectedIds  }) {

  return (
    <div className={styles.container}> 
        <h3>لیست مخاطبین</h3>
        {contacts.length ? (       
             <ul className={styles.contacts}>
            {contacts.map((contact) => ( 
                <ContactItem  key={contact.id} data={contact}  deleteHandler={deleteHandler} editHandler={editHandler}      toggleSelect={toggleSelect}
                isSelected={selectedIds.includes(contact.id)}  />
            ))}
        </ul>) : (<p className={styles.message}>مخاطبی برای نمایش وجود ندارد!</p>) }
    </div>
  )
}

export default ContactsList













