import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Состояния
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [taskText, setTaskText] = useState('');
  const [category, setCategory] = useState('Работа');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  // Эффект для сохранения в localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Добавление задачи
  const addTask = (e) => {
    e.preventDefault();
    if (taskText.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      category: category,
      completed: false,
      createdAt: new Date().toLocaleString()
    };

    setTasks([...tasks, newTask]);
    setTaskText('');
  };

  // Переключение статуса задачи
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Удаление задачи
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Удаление всех выполненных задач
  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  // Фильтрация задач
  const filteredTasks = tasks.filter(task => {
    // Поиск по тексту
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    // Фильтр по статусу
    const matchesFilter =
        filter === 'all' ? true :
            filter === 'active' ? !task.completed :
                task.completed;

    return matchesSearch && matchesFilter;
  });

  // Статистика
  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  // Категории с подсчётом
  const categories = ['Работа', 'Личное', 'Учёба', 'Дом'];
  const categoryCount = (cat) => tasks.filter(t => t.category === cat).length;

  return (
      <div className="app">
        <h1>📝 Менеджер задач</h1>

        {/* Статистика */}
        <div className="stats">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span>Всего</span>
          </div>
          <div className="stat-card active">
            <span className="stat-number">{stats.active}</span>
            <span>Активных</span>
          </div>
          <div className="stat-card completed">
            <span className="stat-number">{stats.completed}</span>
            <span>Выполнено</span>
          </div>
        </div>

        {/* Форма добавления */}
        <form onSubmit={addTask} className="add-form">
          <input
              type="text"
              placeholder="Что нужно сделать?"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              className="task-input"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="category-select">
            {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button type="submit" className="add-btn">+ Добавить</button>
        </form>

        {/* Поиск и фильтры */}
        <div className="controls">
          <input
              type="text"
              placeholder="🔍 Поиск задач..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
          />
          <div className="filter-buttons">
            <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
              Все
            </button>
            <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>
              Активные
            </button>
            <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>
              Выполненные
            </button>
          </div>
        </div>

        {/* Категории */}
        <div className="categories">
          <h3>📂 Категории</h3>
          <div className="category-list">
            {categories.map(cat => (
                <span key={cat} className="category-tag">
              {cat} ({categoryCount(cat)})
            </span>
            ))}
          </div>
        </div>

        {/* Список задач */}
        <div className="task-list">
          {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <p>🎉 Нет задач!</p>
                <p>Добавьте первую задачу выше</p>
              </div>
          ) : (
              filteredTasks.map(task => (
                  <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                        className="task-checkbox"
                    />
                    <div className="task-content">
                      <span className="task-text">{task.text}</span>
                      <div className="task-meta">
                        <span className="task-category">{task.category}</span>
                        <span className="task-date">📅 {task.createdAt}</span>
                      </div>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="delete-btn">🗑️</button>
                  </div>
              ))
          )}
        </div>

        {/* Кнопка очистки выполненных */}
        {stats.completed > 0 && (
            <button onClick={clearCompleted} className="clear-btn">
              🧹 Очистить выполненные ({stats.completed})
            </button>
        )}
      </div>
  );
}

export default App;