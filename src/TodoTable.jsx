import React, { useRef, useState } from "react";

export default function TodoTable() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const inputRef = useRef(null);

  const handleAdd = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      name: task,
    };

    setTasks([...tasks, newTask]);
    setTask("");

    inputRef.current.focus();
  };

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    setTasks(updatedTasks);
  };
  return (
    <div>
      <div className="input-area">
        <input
          type="text"
          ref={inputRef}
          placeholder="Enter task...."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Task</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="3">No tasks added</td>
            </tr>
          ) : (
            tasks.map((t, index) => (
              <tr key={t.id}>
                <td>{index + 1}</td>
                <td>{t.name}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
