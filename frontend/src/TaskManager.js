import React, { useCallback, useEffect, useState } from 'react';
import { FaCalendarAlt, FaCheck, FaExclamationCircle, FaFilter, FaMoon, FaPencilAlt, FaPlus, FaSearch, FaSignOutAlt, FaSun, FaTimes, FaTrash, FaUserCircle } from 'react-icons/fa';
import { ToastContainer } from 'react-toastify';
import { CreateTask, DeleteTaskById, GetAllTasks, UpdateTaskById } from './api';
import DashboardCards from './components/DashboardCards';
import { useTheme } from './context/ThemeContext';
import { notify } from './utils';

function TaskManager({ user, onLogout }) {
    const { isDark, toggleTheme } = useTheme();
    const [input, setInput] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [dueDate, setDueDate] = useState('');
    
    const [tasks, setTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);
    const [updateTask, setUpdateTask] = useState(null);

    // Filters and Search
    const [searchTerm, setSearchTerm] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortBy, setSortBy] = useState('newest');

    const fetchAllTasks = useCallback(async () => {
        try {
            const res = await GetAllTasks();
            if (res.success && Array.isArray(res.data)) {
                setTasks(res.data);
            } else {
                setTasks([]);
                if (res.message && res.message.includes('Unauthorized')) {
                    onLogout();
                }
            }
        } catch (err) {
            console.error(err);
            notify('Failed to fetch tasks', 'error');
        }
    }, [onLogout]);

    const applyFiltersAndSort = useCallback(() => {
        let result = [...tasks];

        if (searchTerm.trim()) {
            result = result.filter(item =>
                item.taskName.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (priorityFilter !== 'All') {
            result = result.filter(item => item.priority === priorityFilter);
        }

        if (statusFilter === 'Active') {
            result = result.filter(item => !item.isDone);
        } else if (statusFilter === 'Completed') {
            result = result.filter(item => item.isDone);
        }

        result.sort((a, b) => {
            if (sortBy === 'newest') {
                return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
            } else if (sortBy === 'oldest') {
                return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
            } else if (sortBy === 'dueDate') {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            } else if (sortBy === 'priority') {
                const map = { High: 3, Medium: 2, Low: 1 };
                return map[b.priority || 'Medium'] - map[a.priority || 'Medium'];
            }
            return 0;
        });

        setFilteredTasks(result);
    }, [tasks, searchTerm, priorityFilter, statusFilter, sortBy]);

    useEffect(() => {
        fetchAllTasks();
    }, [fetchAllTasks]);

    useEffect(() => {
        applyFiltersAndSort();
    }, [applyFiltersAndSort]);

    useEffect(() => {
        if (updateTask) {
            setInput(updateTask.taskName);
            setPriority(updateTask.priority || 'Medium');
            setDueDate(updateTask.dueDate ? new Date(updateTask.dueDate).toISOString().split('T')[0] : '');
        } else {
            resetForm();
        }
    }, [updateTask]);

    const resetForm = () => {
        setInput('');
        setPriority('Medium');
        setDueDate('');
        setUpdateTask(null);
    };

    const handleSaveTask = async (e) => {
        e.preventDefault();
        if (!input.trim()) {
            notify('Task title cannot be empty', 'error');
            return;
        }

        if (updateTask) {
            const obj = {
                taskName: input.trim(),
                isDone: updateTask.isDone,
                priority,
                dueDate: dueDate || null
            };
            try {
                const { success, message } = await UpdateTaskById(updateTask._id, obj);
                if (success) {
                    notify(message || 'Task updated successfully', 'success');
                    resetForm();
                    fetchAllTasks();
                } else {
                    notify(message || 'Failed to update task', 'error');
                }
            } catch (err) {
                notify('Failed to update task', 'error');
            }
        } else {
            const obj = {
                taskName: input.trim(),
                isDone: false,
                priority,
                dueDate: dueDate || null
            };
            try {
                const { success, message } = await CreateTask(obj);
                if (success) {
                    notify(message || 'Task created successfully', 'success');
                    resetForm();
                    fetchAllTasks();
                } else {
                    notify(message || 'Failed to create task', 'error');
                }
            } catch (err) {
                notify('Failed to create task', 'error');
            }
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            const { success, message } = await DeleteTaskById(id);
            if (success) {
                notify(message || 'Task deleted', 'success');
                if (updateTask && updateTask._id === id) {
                    resetForm();
                }
                fetchAllTasks();
            } else {
                notify(message || 'Failed to delete task', 'error');
            }
        } catch (err) {
            notify('Failed to delete task', 'error');
        }
    };

    const handleCheckAndUncheck = async (item) => {
        const { _id, isDone } = item;
        const obj = {
            isDone: !isDone
        };
        try {
            const { success, message } = await UpdateTaskById(_id, obj);
            if (success) {
                notify(message || 'Task status updated', 'success');
                fetchAllTasks();
            } else {
                notify(message || 'Failed to update status', 'error');
            }
        } catch (err) {
            notify('Failed to update task status', 'error');
        }
    };

    const getPriorityBadgeClass = (p) => {
        switch (p) {
            case 'High':
                return 'bg-danger-subtle text-danger border border-danger-subtle';
            case 'Medium':
                return 'bg-warning-subtle text-warning border border-warning-subtle';
            case 'Low':
                return 'bg-success-subtle text-success border border-success-subtle';
            default:
                return 'bg-secondary-subtle text-secondary border border-secondary-subtle';
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        const d = new Date(dateStr);
        return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const isOverdue = (dateStr, isDone) => {
        if (!dateStr || isDone) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const d = new Date(dateStr);
        return d < today;
    };

    return (
        <div className="container py-4" style={{ maxWidth: '960px' }}>
            {/* Header with User Profile */}
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-4 card p-3 rounded-4 shadow-sm">
                <div className="d-flex align-items-center mb-2 mb-sm-0">
                    <div className="bg-primary text-white rounded-circle p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                        <FaUserCircle className="fs-3" />
                    </div>
                    <div>
                        <h5 className="mb-0 fw-bold text-dark">{user?.name || 'Task Manager'}</h5>
                        <small className="text-muted">{user?.email}</small>
                    </div>
                </div>
                <div className="d-flex align-items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="btn btn-theme-toggle rounded-circle p-2 d-flex align-items-center justify-content-center shadow-sm"
                        style={{ width: '38px', height: '38px' }}
                        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        type="button"
                    >
                        {isDark ? <FaSun className="text-warning fs-5" /> : <FaMoon className="text-secondary fs-5" />}
                    </button>
                    <button
                        onClick={onLogout}
                        className="btn btn-outline-danger btn-sm rounded-3 d-flex align-items-center gap-2 fw-semibold px-3 py-2"
                    >
                        <FaSignOutAlt /> Sign Out
                    </button>
                </div>
            </div>

            {/* Top Dashboard Summary Cards */}
            <DashboardCards tasks={tasks} />

            {/* Task Form Card */}
            <div className="card border shadow-sm rounded-4 p-4 mb-4">
                <h5 className="fw-bold mb-3 text-dark d-flex align-items-center gap-2">
                    {updateTask ? <FaPencilAlt className="text-primary fs-6" /> : <FaPlus className="text-primary fs-6" />}
                    {updateTask ? 'Edit Task' : 'Add New Task'}
                </h5>
                <form onSubmit={handleSaveTask}>
                    <div className="row g-3">
                        <div className="col-12 col-md-6">
                            <label className="form-label small fw-semibold text-secondary">Task Description</label>
                            <input
                                type="text"
                                className="form-control rounded-3"
                                placeholder="What needs to be done?"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-6 col-md-3">
                            <label className="form-label small fw-semibold text-secondary">Priority</label>
                            <select
                                className="form-select rounded-3"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                            >
                                <option value="Low">Low Priority</option>
                                <option value="Medium">Medium Priority</option>
                                <option value="High">High Priority</option>
                            </select>
                        </div>
                        <div className="col-6 col-md-3">
                            <label className="form-label small fw-semibold text-secondary">Due Date</label>
                            <input
                                type="date"
                                className="form-control rounded-3"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-3">
                        {updateTask && (
                            <button
                                type="button"
                                className="btn btn-white rounded-3 px-3 fw-semibold d-flex align-items-center gap-1"
                                onClick={resetForm}
                            >
                                <FaTimes /> Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            className="btn btn-indigo rounded-3 px-4 fw-semibold d-flex align-items-center gap-2"
                        >
                            {updateTask ? <FaPencilAlt /> : <FaPlus />}
                            {updateTask ? 'Update Task' : 'Add Task'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Filter and Search Bar */}
            <div className="card border shadow-sm rounded-4 p-3 mb-4">
                <div className="row g-2 align-items-center">
                    <div className="col-12 col-md-4">
                        <div className="input-group">
                            <span className="input-group-text border rounded-start-3 text-secondary">
                                <FaSearch />
                            </span>
                            <input
                                type="text"
                                className="form-control border rounded-end-3"
                                placeholder="Search tasks..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center gap-2">
                            <FaFilter className="text-muted small" />
                            <select
                                className="form-select form-select-sm rounded-3"
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                            >
                                <option value="All">All Priorities</option>
                                <option value="High">High Only</option>
                                <option value="Medium">Medium Only</option>
                                <option value="Low">Low Only</option>
                            </select>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <select
                            className="form-select form-select-sm rounded-3"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <div className="col-12 col-md-2">
                        <select
                            className="form-select form-select-sm rounded-3"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                            <option value="dueDate">Due Date</option>
                            <option value="priority">Priority</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Task List */}
            <div className="d-flex flex-column gap-2 mb-4">
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-5 card rounded-4 border">
                        <p className="text-muted mb-0 fs-6">No tasks found. Add a task above to get started!</p>
                    </div>
                ) : (
                    filteredTasks.map((item) => {
                        const overdue = isOverdue(item.dueDate, item.isDone);
                        return (
                            <div
                                key={item._id}
                                className={`card border shadow-sm rounded-4 p-3 d-flex flex-row align-items-center justify-content-between transition-all ${
                                    item.isDone ? 'opacity-75' : ''
                                }`}
                            >
                                <div className="d-flex align-items-center gap-3 flex-grow-1 me-3">
                                    <button
                                        onClick={() => handleCheckAndUncheck(item)}
                                        className={`btn btn-sm rounded-circle d-flex align-items-center justify-content-center p-0 ${
                                            item.isDone ? 'btn-success text-white' : 'btn-outline-secondary'
                                        }`}
                                        style={{ width: '30px', height: '30px', minWidth: '30px' }}
                                        type="button"
                                        title={item.isDone ? 'Mark Pending' : 'Mark Complete'}
                                    >
                                        {item.isDone && <FaCheck className="fs-6" />}
                                    </button>

                                    <div className="d-flex flex-column flex-grow-1">
                                        <span
                                            className={`fw-semibold text-dark fs-6 ${
                                                item.isDone ? 'text-decoration-line-through text-muted' : ''
                                            }`}
                                        >
                                            {item.taskName}
                                        </span>

                                        <div className="d-flex align-items-center gap-2 mt-1 flex-wrap">
                                            <span className={`badge rounded-pill ${getPriorityBadgeClass(item.priority)} px-2 py-1`}>
                                                {item.priority || 'Medium'}
                                            </span>

                                            {item.dueDate && (
                                                <span
                                                    className={`badge rounded-pill d-flex align-items-center gap-1 px-2 py-1 ${
                                                        overdue
                                                            ? 'bg-danger-subtle text-danger border border-danger-subtle'
                                                            : 'bg-body-tertiary text-secondary border'
                                                    }`}
                                                >
                                                    {overdue ? <FaExclamationCircle /> : <FaCalendarAlt />}
                                                    {formatDate(item.dueDate)}
                                                    {overdue && ' (Overdue)'}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <button
                                        onClick={() => setUpdateTask(item)}
                                        className="btn btn-white text-primary btn-sm rounded-3 p-2 d-flex align-items-center justify-content-center"
                                        type="button"
                                        title="Edit Task"
                                    >
                                        <FaPencilAlt />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteTask(item._id)}
                                        className="btn btn-white text-danger btn-sm rounded-3 p-2 d-flex align-items-center justify-content-center"
                                        type="button"
                                        title="Delete Task"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Toast Container */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} theme={isDark ? "dark" : "light"} />
        </div>
    );
}

export default TaskManager;