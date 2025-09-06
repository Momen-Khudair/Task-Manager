import { useState } from "react";
import { FaTrash, FaCheck } from "react-icons/fa";
import { LiaCheckCircleSolid } from "react-icons/lia";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddTask = () => {
    if (newTask.title.trim() === "") return;
    setTasks([...tasks,{id: Date.now(),title: newTask.title,description: newTask.description,}]);
    setNewTask({ title: "", description: "" });
    setShowAddForm(false);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  return (
    <div className="app">
      <header>
        <h1>مدير المهام</h1>
        <p>تطبيق بسيط إدارة المهام اليومية</p>
      </header>

      {/* SHOW TASKS */}
      {!showAddForm ? (
        <div className="main-content">
          <button className="add-btn" onClick={() => setShowAddForm(true)}>
            إضافة مهمة جديدة +
          </button>

          {tasks.length === 0 ? (
            <div className="empty-state">
              <LiaCheckCircleSolid className="circle-check" />
              <h2>لا توجد مهام حالياً</h2>
              <p>إبدأ بإضافة مهمة جديدة لتنظيم يومك</p>
            </div>
          ) : 
          (
            <div className="tasks-list">
              <h2>({tasks.length}) المهام</h2>
              <ul>
                {tasks.map((task) => (
                  <li key={task.id}>
                    <div className="task-content">
                      <strong>- {task.title}</strong>
                      {task.description && <p>{task.description}</p>}
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteTask(task.id)}
                      aria-label="حذف المهمة"
                    >
                      <FaTrash />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showSuccess && (
            <div className="success-message">تم إضافة المهمة بنجاح</div>
          )}
        </div>
      ) : 
      /* SHOW FORM */ 
      (
        <div className="add-task-form">
          <h2>إضافة مهمة جديدة</h2>

          <div className="form-group">
            <label htmlFor="title">عنوان المهمة</label>
            <input
              type="text"
              name="title"
              id="title"
              placeholder="أدخل عنوان المهمة"
              value={newTask.title}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">وصف المهمة</label>
            <input
              type="text"
              name="description"
              id="description"
              placeholder="أدخل وصف المهمة"
              value={newTask.description}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-actions">
            <button
              className="cancel-btn"
              onClick={() => setShowAddForm(false)}
            >
              إلغاء
            </button>
            <button className="add-task-btn" onClick={handleAddTask}>
              إضافة المهمة
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
