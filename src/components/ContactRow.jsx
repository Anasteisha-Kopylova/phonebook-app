import PropTypes from "prop-types";
import { Button, Row, Col, Stack } from "react-bootstrap";

function ContactRow({ contact, onEdit, onDelete }) {
  return (
    <Row className="align-items-center">
      <Col>
        <Stack gap={1}>
          <strong>{contact.name}</strong>
          <span>{contact.phone}</span>
          <span>{contact.email}</span>
        </Stack>
      </Col>
      <Col xs="auto">
        <Button
          variant="warning"
          size="md"
          onClick={() => onEdit(contact)}
          style={{ marginRight: "8px" }}
        >
          Edit
        </Button>
        <Button variant="danger" size="md" onClick={() => onDelete(contact.id)}>
          Delete
        </Button>
      </Col>
    </Row>
  );
}

ContactRow.propTypes = {
  contact: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ContactRow;
