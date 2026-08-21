import { useEffect, useState } from "react";
import "../App.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // Edit
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // Filter
  const [filter, setFilter] = useState("all");

  // Get tasks
  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((error) => console.log(error));
  }, []);

  // Add task
  const addTask = async () => {
    if (!title.trim()) return;

    const res = await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title.trim(),
        completed: false,
      }),
    });

    const newTask = await res.json();

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
  };

  // Delete task
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE",
    });

    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  // Complete / Undo
  const toggleTask = async (task) => {
    const res = await fetch(`http://localhost:5000/tasks/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !task.completed,
      }),
    });

    const updatedTask = await res.json();

    setTasks((prev) =>
      prev.map((item) =>
        item._id === updatedTask._id ? updatedTask : item
      )
    );
  };

  // Start editing
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
  };

  // Save edited task
  const saveEdit = async (id) => {
    if (!editTitle.trim()) return;

    const res = await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: editTitle.trim(),
      }),
    });

    const updatedTask = await res.json();

    setTasks((prev) =>
      prev.map((task) =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );

    setEditingId(null);
    setEditTitle("");
  };

  // Statistics
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">
        <div>
          <span className="dashboard-label">WORKSPACE</span>
          <h1>My Tasks</h1>
          <p>Stay organized and keep your day moving.</p>
        </div>
      </header>

      {/* Statistics */}
      <section className="stats-grid">

        <div className="stat-card">
          <span>Total tasks</span>
          <strong>{total}</strong>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <strong>{completed}</strong>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <strong>{pending}</strong>
        </div>

      </section>

      {/* Task section */}
      <section className="task-panel">

        <div className="task-panel-header">
          <h2>Tasks</h2>
          <p>Add something you want to accomplish.</p>
        </div>

        {/* Add task */}
        <div className="task-input">

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
            placeholder="What needs to be done?"
          />

          <button
            className="add-task-btn"
            onClick={addTask}
          >
            + Add task
          </button>

        </div>

        {/* Filters */}
        <div className="filters">

          <button
            className={filter === "all" ? "filter-active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "filter-active" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={filter === "completed" ? "filter-active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>

        </div>

        {/* Tasks */}
        <div className="task-list">

          {filteredTasks.length === 0 && (
            <div className="empty">
              <h3>No tasks found</h3>
              <p>There are no tasks in this section.</p>
            </div>
          )}

          {filteredTasks.map((task) => (

            <div
              className={
                task.completed
                  ? "task-card completed-task"
                  : "task-card"
              }
              key={task._id}
            >

              {/* Check */}
              <button
                className={
                  task.completed
                    ? "task-check checked"
                    : "task-check"
                }
                onClick={() => toggleTask(task)}
              >
                {task.completed ? "✓" : ""}
              </button>

              {/* Edit mode */}
              {editingId === task._id ? (

                <div className="edit-area">

                  <input
                    value={editTitle}
                    onChange={(e) =>
                      setEditTitle(e.target.value)
                    }
                    autoFocus
                  />

                  <button
                    className="save-edit"
                    onClick={() => saveEdit(task._id)}
                  >
                    Save
                  </button>

                  <button
                    className="cancel-edit"
                    onClick={() => {
                      setEditingId(null);
                      setEditTitle("");
                    }}
                  >
                    Cancel
                  </button>

                </div>

              ) : (

                <>
                  <div className="task-content">

                    <span>{task.title}</span>

                    <small>
                      {task.completed
                        ? "Completed"
                        : "In progress"}
                    </small>

                  </div>

                  <button
                    className="edit-task"
                    onClick={() => startEdit(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-task"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </>

              )}

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Dashboard;