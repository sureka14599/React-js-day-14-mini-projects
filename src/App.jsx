import React from "react";
import LoginForm from "./components/LoginForm.jsx";
import TodoList from "./components/TodoList.jsx";
import ContactForm from "./components/ContactForm.jsx";
import SubscriptionForm from "./components/SubscriptionForm.jsx";

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Mini Projects</h1>

      <hr />
      <LoginForm />

      <hr />
      <TodoList />

      <hr />
      <ContactForm />

      <hr />
      <SubscriptionForm />
    </div>
  );
}

export default App;
