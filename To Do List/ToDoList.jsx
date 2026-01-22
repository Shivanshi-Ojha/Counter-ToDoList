import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  //  ADD OR UPDATE TASK
  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    // UPDATE
    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    }
    // ADD
    else {
      setTasks([...tasks, task]);
    }

    setTask("");
  };

  // ✅ DELETE TASK
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // ✅ EDIT TASK
  const editTask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-lg">
            <div className="card-header bg-primary text-white text-center">
              <h3>📝 To Do List App</h3>
            </div>

            <div className="card-body">

              {/* INPUT */}
              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your task"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                />

                <button className="btn btn-success" onClick={addTask}>
                  {editIndex !== null ? "Update" : "Add"}
                </button>
              </div>

              {/* TASK LIST */}
              <ul className="list-group">
                {tasks.length === 0 && (
                  <li className="list-group-item text-center text-muted">
                    No task added
                  </li>
                )}

                {tasks.map((item, index) => (
                  <li
                    key={index}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {item}

                    <div>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => editTask(index)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteTask(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
