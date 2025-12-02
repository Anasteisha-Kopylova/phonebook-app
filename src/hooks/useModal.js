import { useState } from "react";

export function useModal() {
  const [showModal, setShowModal] = useState(false);
  const [editContact, setEditContact] = useState(null);

  const openModal = (contact = null) => {
    setEditContact(contact);
    setShowModal(true);
  };

  const closeModal = () => {
    setEditContact(null);
    setShowModal(false);
  };

  return { showModal, editContact, openModal, closeModal };
}
