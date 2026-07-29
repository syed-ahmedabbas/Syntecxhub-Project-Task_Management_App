import React from 'react';
import { FaCheckCircle, FaExclamationTriangle, FaHourglassHalf, FaTasks } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

function DashboardCards({ tasks }) {
    const { isDark } = useTheme();
    const total = tasks.length;
    const completed = tasks.filter(t => t.isDone).length;
    const pending = tasks.filter(t => !t.isDone).length;
    const highPriority = tasks.filter(t => t.priority === 'High' && !t.isDone).length;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    const cards = [
        {
            title: 'Total Tasks',
            count: total,
            icon: <FaTasks className="fs-4 text-primary" />,
            badge: `${completionPercentage}% Completed`,
            badgeClass: 'bg-primary-subtle text-primary border border-primary-subtle'
        },
        {
            title: 'Completed',
            count: completed,
            icon: <FaCheckCircle className="fs-4 text-success" />,
            badge: 'Done',
            badgeClass: 'bg-success-subtle text-success border border-success-subtle'
        },
        {
            title: 'Pending',
            count: pending,
            icon: <FaHourglassHalf className="fs-4 text-warning" />,
            badge: 'In Progress',
            badgeClass: 'bg-warning-subtle text-warning border border-warning-subtle'
        },
        {
            title: 'High Priority',
            count: highPriority,
            icon: <FaExclamationTriangle className="fs-4 text-danger" />,
            badge: 'Needs Attention',
            badgeClass: 'bg-danger-subtle text-danger border border-danger-subtle'
        }
    ];

    return (
        <div className="row g-3 mb-4 w-100 m-0">
            {cards.map((card, idx) => (
                <div key={idx} className="col-12 col-sm-6 col-lg-3 px-1">
                    <div className="card h-100 border rounded-4 p-3 shadow-sm">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="fw-semibold text-secondary small">{card.title}</span>
                            <div className={`p-2 rounded-circle border shadow-sm d-flex align-items-center justify-content-center ${isDark ? 'bg-dark' : 'bg-light'}`} style={{ width: '42px', height: '42px' }}>
                                {card.icon}
                            </div>
                        </div>
                        <div className="d-flex align-items-baseline justify-content-between">
                            <h2 className="fw-bold mb-0 text-dark">{card.count}</h2>
                            <span className={`badge rounded-pill px-2 py-1 small ${card.badgeClass}`}>
                                {card.badge}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default DashboardCards;
