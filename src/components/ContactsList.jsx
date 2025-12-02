import PropTypes from "prop-types";
import ListGroup from "react-bootstrap/ListGroup";
import ContactRow from "./ContactRow";

function ContactsList({ contacts, onEdit, onDelete }) {
  return (
    <ListGroup style={{ marginTop: "20px" }}>
      {contacts.map((contact) => (
        <ListGroup.Item key={contact.id} as="div">
          <ContactRow contact={contact} onEdit={onEdit} onDelete={onDelete} />
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}

ContactsList.propTypes = {
  contacts: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ContactsList;
