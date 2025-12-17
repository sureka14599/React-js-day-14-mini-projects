import React, { useState } from "react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: values.name.trim() === "" ? "Name is required" : "",
      email:
        values.email.trim() === ""
          ? "Email is required"
          : !emailRegex.test(values.email)
          ? "Invalid email format"
          : "",
      message: values.message.trim() === "" ? "Message is required" : "",
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((msg) => msg !== "");
    if (!hasError) {
      console.log("Contact form data:", values);
    }
  };

  return (
    <section>
      <h2>Mini Project 3: Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            Name:{" "}
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
            />
          </label>
          {errors.name && (
            <div style={{ color: "red", fontSize: "0.85rem" }}>
              {errors.name}
            </div>
          )}
        </div>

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
            Message:{" "}
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
            />
          </label>
          {errors.message && (
            <div style={{ color: "red", fontSize: "0.85rem" }}>
              {errors.message}
            </div>
          )}
        </div>

        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default ContactForm;
