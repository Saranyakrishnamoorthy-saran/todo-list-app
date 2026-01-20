import { useEffect, useState } from "react";
import "./ToDoList.css";
export function ToDoList() {
  const [tasks, setTasks] = useState(() => {
    const data = localStorage.getItem("myTasks");
    return data ? JSON.parse(data) : [];
  });
  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleChange(e) {
    setNewTask(e.target.value);
  }

  function addNewTask() {
    if (newTask == "") alert("Task is empty!Please enter your task");
    else {
      if (editId !== null) {
        const updatedTasks = tasks.map((t) =>
          t.taskId === editId ? { ...t, task: newTask } : t,
        );
        setTasks(updatedTasks);
        setEditId(null);
      } else {
        let task = null;

        if (tasks.length === 0) {
          task = {
            taskId: 1,
            task: newTask,
          };
        } else {
          task = {
            taskId: tasks.length + 1,
            task: newTask,
          };
        }
        setTasks([task, ...tasks]);
      }
      setNewTask("");
    }
  }

  function deleteTask(id) {
    const updatedTask = tasks.filter((t) => t.taskId !== id);
    setTasks(updatedTask);
    if(editId === id) setEditId(null)
  }

  function editTask(task) {
    setNewTask(task.task)
    setEditId(task.taskId)
  }

  return (
    <div className="main">
      <h2>Add your Daily Tasks</h2>
      <div className="container">
        <input
          type="text"
          placeholder="Enter your task"
          value={newTask}
          name="task"
          onChange={handleChange}
        />
        <button onClick={addNewTask}>Add Task</button>
      </div>
      <div className="displaycontainer">
        {tasks.map((t) => {
          return (
            <p key={t.taskId} className="task-row">
              <span className="task-text">{t.task}</span>
              <div className="task-buttons">
                <button onClick={()=> editTask(t)}>✏️</button>
                <button onClick={() => deleteTask(t.taskId)}>❌</button>
              </div>
            </p>
          );
        })}
      </div>
    </div>
  );
}
export default ToDoList;
