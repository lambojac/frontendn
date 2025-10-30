import React, { useState, useEffect } from "react";
import {
  getContacts,
  addContact,
  updateContact,
  deleteContact,
} from "./api";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchContacts = async () => {
    const { data } = await getContacts();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleSave = async (form) => {
    if (selected) {
      await updateContact(selected._id, form);
      setSelected(null);
    } else {
      await addContact(form);
    }
    fetchContacts();
  };

  const handleDelete = async (id) => {
    await deleteContact(id);
    fetchContacts();
  };

  return (
    <div className="container">
      <h1>📇 Mini Contact Manager</h1>
      <ContactForm onSave={handleSave} selected={selected} />
      <ContactList
        contacts={contacts}
        onEdit={(c) => setSelected(c)}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
