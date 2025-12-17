import React, { useState } from "react";

function TodoList() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTask = { id: Date.now(), text: trimmed };
    setTasks((prev) => [...prev, newTask]);
    setTaskText("");
  };

  const handleRemove = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <section>
      <h2>Mini Project 2: Dynamic Todo List</h2>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Enter a task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Add Task
        </button>
      </form>

      <ul style={{ marginTop: "1rem", paddingLeft: "1.2rem" }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "0.3rem" }}>
            {task.text}{" "}
            <button type="button" onClick={() => handleRemove(task.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TodoList;
