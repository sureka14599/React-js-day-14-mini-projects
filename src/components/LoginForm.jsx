import React, { useState } from "react";

function LoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      email: values.email.trim() === "" ? "Email is required" : "",
      password: values.password.trim() === "" ? "Password is required" : "",
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((msg) => msg !== "");
    if (!hasError) {
      console.log("Login data:", values);
    }
  };

  return (
    <section>
      <h2>Mini Project 1: Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Email:{" "}
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
            />
          </label>
          {errors.email && (
            <div style={{ color: "red", fontSize: "0.85rem" }}>
              {errors.email}
            </div>
          )}
        </div>

        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Password:{" "}
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
            />
          </label>
          {errors.password && (
            <div style={{ color: "red", fontSize: "0.85rem" }}>
              {errors.password}
            </div>
          )}
        </div>

        <button type="submit">Login</button>
      </form>
    </section>
  );
}

export default LoginForm;
