import React, { useState } from "react";
import ContactsList from "../components/ContactsList.jsx";
import inputs from "../constants/inputs.js";
import styles from "./Contacts.module.css";
import Modal from "./Modal.jsx";
import EditModal from "./EditModal.jsx";
import ConfirmEditModal from "./ConfirmEditModal.jsx";
import Search from "./Search.jsx";
import { useContact } from "../Context/ContactContext.jsx";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import generateId from "../utils/generateId";
import contactSchema from "../utils/validationSchema";


function Contacts() {
  const [pendingEditData, setPendingEditData] = useState(null);

  const {
    state: {
      showModal,
      showEditModal,
      showEditConfirmModal,
      showBulkDeleteModal,
      targetId,
      contacts,
      selectedIds,
      searchTerm,
      alert,
      editingId,
    },
    dispatch,
  } = useContact();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      lastName: "",
      email: "",
      phone: "",
    },
    resolver: yupResolver(contactSchema),
  });

  const addHandler = (data) => {
    if (editingId) return;

    const newContact = { ...data, id: generateId() };
    dispatch({ type: "ADD_CONTACT", payload: newContact });
    dispatch({ type: "CLEAR_ALERT" });
    reset();
  };

  const editHandler = (contactData) => {
    dispatch({ type: "SET_EDITING_ID", payload: contactData.id });
    dispatch({ type: "SET_EDIT_MODAL", payload: true });
  };

  const openDeleteModal = (id) => {
    dispatch({ type: "SET_MODAL", payload: true });
    dispatch({ type: "SET_TARGET_ID", payload: id });
  };

  const handleDeleteConfirm = () => {
    dispatch({ type: "DELETE_CONTACT", payload: targetId });
    dispatch({ type: "SET_MODAL", payload: false });
    dispatch({ type: "SET_TARGET_ID", payload: null });
  };

  const toggleSelect = (id) => {
    dispatch({ type: "TOGGLE_SELECT", payload: id });
  };

  const handleBulkDeleteClick = () => {
    if (selectedIds.length === 0) return;
    dispatch({ type: "SET_BULK_DELETE_MODAL", payload: true });
  };

  const confirmBulkDelete = () => {
    dispatch({ type: "BULK_DELETE", payload: selectedIds });
    dispatch({ type: "CLEAR_SELECTION" });
    dispatch({ type: "SET_BULK_DELETE_MODAL", payload: false });
  };

  const confirmEditHandler = () => {
    if (!pendingEditData) return;

    dispatch({ type: "EDIT_CONTACT", payload: pendingEditData });
    dispatch({ type: "CLEAR_EDITING_ID" });
    setPendingEditData(null);
    dispatch({ type: "SET_EDIT_CONFIRM_MODAL", payload: false });
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
    contact.lastName.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const handleSearch = (value) => {
    dispatch({ type: "SET_SEARCH", payload: value });
  };

  const editingContact = contacts.find((c) => c.id === editingId);

  return (
    <div className={styles.container}>
      <Search searchTerm={searchTerm} onSearch={handleSearch} />

      <form onSubmit={handleSubmit(addHandler)} className={styles.form}>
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
        <button type="submit">افزودن به مخاطبین</button>
      </form>

      {alert && <div className={styles.alert}><p>{alert}</p></div>}

      <ContactsList
        contacts={filteredContacts}
        deleteHandler={openDeleteModal}
        editHandler={editHandler}
        toggleSelect={toggleSelect}
        selectedIds={selectedIds}
      />

      {contacts.length > 0 && (
        <button
          className={styles.group}
          onClick={handleBulkDeleteClick}
          disabled={!selectedIds.length}
        > حذف گروهی
        </button>
      )}

      {showModal && (
        <Modal
          message="آیا مطمئن هستید که می‌خواهید این مخاطب را حذف کنید؟"
          onConfirm={handleDeleteConfirm}
          onCancel={() => dispatch({ type: "SET_MODAL", payload: false })}
        />
      )}

      {showEditModal && editingContact && (
        <EditModal
          contact={editingContact}
          onSave={(data) => {
            setPendingEditData({ ...data, id: editingId });
            dispatch({ type: "SET_EDIT_MODAL", payload: false });
            dispatch({ type: "SET_EDIT_CONFIRM_MODAL", payload: true });
          }}
          onCancel={() => dispatch({ type: "SET_EDIT_MODAL", payload: false })}
        />
      )}

      {showEditConfirmModal && (
        <ConfirmEditModal
          onConfirm={confirmEditHandler}
          onCancel={() => {
            dispatch({ type: "SET_EDIT_CONFIRM_MODAL", payload: false });
            dispatch({ type: "SET_EDIT_MODAL", payload: true });
          }}
        />
      )}

      {showBulkDeleteModal && (
        <Modal
          message="آیا از حذف مخاطبین انتخاب‌شده مطمئن هستید؟"
          onConfirm={confirmBulkDelete}
          onCancel={() => dispatch({ type: "SET_BULK_DELETE_MODAL", payload: false })}
        />
      )}
    </div>
  );
}

export default Contacts;
