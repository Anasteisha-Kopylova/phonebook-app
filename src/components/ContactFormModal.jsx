import PropTypes from "prop-types";
import { Modal, Button, Form } from "react-bootstrap";
import { Formik } from "formik";
import { PhoneInput, defaultCountries } from "react-international-phone";
import "react-international-phone/style.css";
import { contactValidationSchema } from "./validationSchema";

function ContactFormModal({
  show,
  handleClose,
  initialValues,
  onSubmit,
  mode,
}) {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {mode === "add" ? "Add Contact" : "Edit Contact"}
        </Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={initialValues}
        enableReinitialize={true}
        validationSchema={contactValidationSchema}
        onSubmit={(values, { setSubmitting }) => {
          onSubmit(values);
          setSubmitting(false);
          handleClose();
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
          isSubmitting,
        }) => (
          <Form onSubmit={handleSubmit}>
            <Modal.Body>
              <Form.Group>
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.name && !!errors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group style={{ marginTop: "10px" }}>
                <Form.Label>Phone</Form.Label>
                <PhoneInput
                  value={values.phone}
                  onChange={(value) => setFieldValue("phone", value)}
                  defaultCountry="ua"
                  countries={defaultCountries}
                  inputClass="form-control"
                />
                {touched.phone && errors.phone && (
                  <div
                    style={{
                      color: "red",
                      fontSize: "0.8rem",
                      marginTop: "4px",
                    }}
                  >
                    {errors.phone}
                  </div>
                )}
              </Form.Group>

              <Form.Group style={{ marginTop: "10px" }}>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="text"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.email && !!errors.email}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={isSubmitting}>
                Save Contact
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}

ContactFormModal.propTypes = {
  show: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
  mode: PropTypes.oneOf(["add", "edit"]).isRequired,
};

export default ContactFormModal;
