import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const TaskModal = ({ show, handleClose, addTask, editTask, userId }) => {
  const [task, setTask] = useState({
    TaskName: "",
    Description: "",
    Status: "Pending",
    Priority: "Low",
  });

  useEffect(() => {
    if (editTask) {
      setTask(editTask);
    } else {
      setTask({
        TaskName: "",
        Description: "",
        Status: "Pending",
        Priority: "Low",
      });
    }
  }, [editTask, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("User not logged in. Cannot save task.");
      return;
    }

    try {
      const payload = editTask
        ? { ...task, UserId: userId, TaskId: editTask.TaskId }
        : { ...task, UserId: userId };

      const url = editTask
        ? `http://localhost:5000/update-task`
        : `http://localhost:5000/create-task`;

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        addTask(result); // update parent state
        handleClose();
      } else {
        alert("Error: " + (result.error || result.message || "Something went wrong"));
      }
    } catch (error) {
      alert("Request failed: " + error.message);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{editTask ? "Edit Task" : "Add Task"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Task Name</Form.Label>
            <Form.Control
              type="text"
              name="TaskName"
              value={task.TaskName}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="Description"
              value={task.Description}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select name="Status" value={task.Status} onChange={handleChange}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="On Hold">On Hold</option>
              <option value="Completed">Completed</option>
              <option value="Incomplete">Incomplete</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Priority</Form.Label>
            <Form.Select name="Priority" value={task.Priority} onChange={handleChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {editTask ? "Update" : "Save Task"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default TaskModal;
