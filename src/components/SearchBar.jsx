import { useMemo } from "react";
import PropTypes from "prop-types";
import Form from "react-bootstrap/Form";
import debounce from "lodash/debounce";

function SearchBar({ value, onChange }) {
  const debouncedOnChange = useMemo(() => debounce(onChange, 300), [onChange]);

  const handleChange = (e) => {
    debouncedOnChange(e.target.value);
  };

  return (
    <Form.Group>
      <Form.Label>Search contact</Form.Label>
      <Form.Control
        type="text"
        placeholder="Enter name or phone to search"
        defaultValue={value}
        onChange={handleChange}
      />
    </Form.Group>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default SearchBar;
