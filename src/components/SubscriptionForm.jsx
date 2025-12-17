import React, { useState } from "react";

function SubscriptionForm() {
  const [values, setValues] = useState({ name: "", email: "", agreed: false });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setValues((prev) => ({ ...prev, [name]: fieldValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.agreed) return;
    console.log("Subscription data:", values);
  };

  return (
    <section>
      <h2>Mini Project 4: Subscription Form</h2>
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
        </div>

        <div style={{ marginBottom: "0.5rem" }}>
          <label>
            <input
              type="checkbox"
              name="agreed"
              checked={values.agreed}
              onChange={handleChange}
            />{" "}
            I agree to the terms and conditions
          </label>
        </div>

        <button type="submit" disabled={!values.agreed}>
          Subscribe
        </button>
      </form>
    </section>
  );
}

export default SubscriptionForm;
