import React, { createContext, useReducer, useContext, useEffect } from "react";


const initialState = {
  contacts: [],
  selectedIds: [],
  searchTerm: "",
  editingId: null,
  alert: "",
  showModal: false,
  showEditModal: false,
  showEditConfirmModal: false,
  showBulkDeleteModal: false,
  targetId: null,
};

const contactReducer = (state, action) => {
  switch (action.type) {
  case "ADD_CONTACT":
  return {...state,contacts: [...state.contacts, action.payload],};

  case "DELETE_CONTACT":
  return {...state,contacts: state.contacts.filter((c) => c.id !== action.payload),};

  case "EDIT_CONTACT":
  return {...state,contacts: state.contacts.map((c) =>c.id === action.payload.id ? action.payload : c),};

  case "BULK_DELETE":
  return {...state,contacts: state.contacts.filter(c => !action.payload.includes(c.id))};

  case "TOGGLE_SELECT":
  const id = action.payload;
  const alreadySelected = state.selectedIds.includes(id);
  return {...state,selectedIds: alreadySelected ? state.selectedIds.filter((item) => item !== id): [...state.selectedIds, id],};


  case "CLEAR_SELECTION":
  return {...state,selectedIds: [],};

  case "SET_SEARCH":
  return {...state,searchTerm: action.payload,};

  case "SET_CONTACTS":
  return {...state,contacts: action.payload};

  case "SET_EDITING_ID":
  return {...state,editingId: action.payload,};

  case "CLEAR_EDITING_ID":
  return {...state,editingId: null,};

  case "SET_ALERT":
  return {...state,alert: action.payload,};

  case "CLEAR_ALERT":
  return {...state,alert: "",};
  
  case "SET_MODAL":
  return { ...state, showModal: action.payload };

  case "SET_EDIT_MODAL":
  return { ...state, showEditModal: action.payload };

  case "SET_EDIT_CONFIRM_MODAL":
  return { ...state, showEditConfirmModal: action.payload };

  case "SET_BULK_DELETE_MODAL":
  return { ...state, showBulkDeleteModal: action.payload };

  case "SET_TARGET_ID":
  return { ...state, targetId: action.payload };

  default:
  return state;
  }
};



const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
    const localData = localStorage.getItem("contacts-data");
    const initialData = localData? { ...initialState, contacts: JSON.parse(localData) }: initialState;
    const [state, dispatch] = useReducer(contactReducer, initialData);

    useEffect(() => {
        localStorage.setItem("contacts-data", JSON.stringify(state.contacts));
      }, [state.contacts]);


  return (
    <ContactContext.Provider value={{ state, dispatch }}>
      {children}
    </ContactContext.Provider>
  );
};

export const useContact = () => useContext(ContactContext);

