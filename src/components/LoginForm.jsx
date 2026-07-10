import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function LoginForm() {
  const initialValues = {
    email: "",
    password: "",
  };

  function handleSubmit(values, { resetForm, setStatus }) {
    setStatus(`Login submitted for ${values.email}`);
    resetForm();
  }

  return (
    <div className="login-card">
      <h2>Employee Login</h2>
      <p className="login-description">
        Enter your email and password to continue.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ status }) => (
          <Form className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>

              <Field
                id="email"
                name="email"
                type="email"
                placeholder="employee@example.com"
              />

              <ErrorMessage
                name="email"
                component="p"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <Field
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
              />

              <ErrorMessage
                name="password"
                component="p"
                className="error-message"
              />
            </div>

            <button type="submit">Login</button>

            {status && <p className="success-message">{status}</p>}
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default LoginForm;