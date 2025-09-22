import React, { useState, useEffect } from "react";
import API from "../api";
import { FaEdit, FaTrash } from "react-icons/fa";
import TaskModal from "../Components/MemberTaskModal"; 
import "../styles/manage.css";

const ManageTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchTasks = async () => {
    if (!user) return;
    try {
      const res = await API.get("/tasks", { headers: { userid: user.userId } });
      setTasks(res.data);
      setFilteredTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Filter tasks based on search term
  useEffect(() => {
    const filtered = tasks.filter((task) =>
      task.TaskName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.Description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.Status || "").toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTasks(filtered);
  }, [searchTerm, tasks]);

  const addOrUpdateTask = (task) => {
    setTasks((prev) => {
      const exists = prev.find((item) => item.TaskId === task.TaskId);
      if (exists) {
        return prev.map((item) => (item.TaskId === task.TaskId ? task : item));
      } else {
        return [...prev, task];
      }
    });
  };

  const handleEdit = (task) => {
    setEditTask(task);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await API.delete(`/delete-task/${id}`, { headers: { userid: user.userId } });
      setTasks((prev) => prev.filter((item) => item.TaskId !== id));
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete task");
    }
  };

  return (
    <div className="manage-container">
      <h2 className="title">Task Management</h2>
      <p className="subtitle">Track and manage your tasks efficiently</p>

      <div className="manage-top-cards">
        <div className="overview-card">
          <h3>Tasks Overview</h3>
          <p className="overview-amount">{tasks.length}</p>
          <span>Total tasks</span>
        </div>
        <div className="add-card">
          <button
            className="add-btn"
            onClick={() => {
              setEditTask(null);
              setShowModal(true);
            }}
          >
            + Add Task
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Tasks Table */}
      <div className="tasks-card">
        <h3>Task List</h3>
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Description</th>
              <th>Create Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((item) => (
              <tr key={item.TaskId}>
                <td>{item.TaskName}</td>
                <td>{item.Description}</td>
                <td>{item.CreateDate?.slice(0, 10) || "-"}</td>
                <td>
                  <span
                    className={`status-tag status-${(item.Status || "")
                      .toLowerCase()
                      .replace(/\s/g, "")}`}
                  >
                    {item.Status}
                  </span>
                </td>
                <td className="task-actions">
                  <FaEdit
                    className="task-icon-edit"
                    onClick={() => handleEdit(item)}
                  />
                  <FaTrash
                    className="task-icon-delete"
                    onClick={() => handleDelete(item.TaskId)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TaskModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        addTask={addOrUpdateTask}
        editTask={editTask}
      />
    </div>
  );
};

export default ManageTasks;
