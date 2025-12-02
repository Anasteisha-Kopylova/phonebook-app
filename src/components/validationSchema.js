import * as Yup from "yup";

export const contactValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .matches(
      /^[A-Za-zА-Яа-яЁё\s]+$/,
      "Name can only contain letters and spaces"
    ),

  phone: Yup.string()
    .required("Phone is required")
    .matches(/^\+\d{10,15}$/, "Phone number is not valid"),

  email: Yup.string().email("Invalid email"),
});
