import { useState } from "react";
import ContactFormModal from "./components/ContactFormModal";
import ContactsList from "./components/ContactsList";
import SearchBar from "./components/SearchBar";
import DeleteConfirmModal from "./components/DeleteConfirmModal";

import { Button, Container, Row, Col } from "react-bootstrap";

import { useContacts } from "./hooks/useContacts";
import { useModal } from "./hooks/useModal";

function App() {
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const { showModal, editContact, openModal, closeModal } = useModal();
  const [search, setSearch] = useState("");

  const [deleteId, setDeleteId] = useState(null);

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const handleDeleteRequest = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    deleteContact(deleteId);
    setDeleteId(null);
  };

  return (
    <Container style={{ paddingTop: "30px", paddingBottom: "40px" }}>
      <Row className="mb-4">
        <Col>
          <h1>Phonebook</h1>
        </Col>
      </Row>

      <Row className="align-items-end mb-4">
        <Col md={8} sm={12}>
          <SearchBar value={search} onChange={setSearch} />
        </Col>

        <Col md={4} sm={12} className="text-md-end mt-sm-3 mt-md-0">
          <Button variant="primary" size="lg" onClick={() => openModal()}>
            Add new contact
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <ContactsList
            contacts={filteredContacts}
            onEdit={openModal}
            onDelete={handleDeleteRequest}
          />
        </Col>
      </Row>

      <ContactFormModal
        show={showModal}
        handleClose={closeModal}
        initialValues={
          editContact ? { ...editContact } : { name: "", phone: "", email: "" }
        }
        onSubmit={editContact ? updateContact : addContact}
        mode={editContact ? "edit" : "add"}
      />

      <DeleteConfirmModal
        show={deleteId !== null}
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
    </Container>
  );
}

export default App;
