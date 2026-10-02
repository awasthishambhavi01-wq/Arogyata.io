import { useEffect, useState } from 'react';
import {
  getUserNotifications, getUnreadNotifications,
  markNotificationRead, markAllNotificationsRead,
  deleteNotification, deleteAllNotifications
} from '../api/services';
import { Bell, BellOff, Check, CheckCheck, Trash2, Trash } from 'lucide-react';
import toast from 'react-hot-toast';

const typeColors = {
  appointment: '#4f8ef7',
  billing: '#22c55e',
  lab: '#a78bfa',
  prescription: '#06b6d4',
  default: '#f59e0b',
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchNotifs = () => {
    setLoading(true);
    (filter === 'unread' ? getUnreadNotifications() : getUserNotifications())
      .then(res => setNotifications(res.data.notifications || res.data.data || []))
      .catch(() => toast.error('Failed to load notifications'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNotifs(); }, [filter]);

  const handleMarkRead = async (id) => {
    try {
      await markNotificationRead(id);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch { toast.error('Failed to mark as read'); }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      toast.success('All notifications marked as read');
    } catch { toast.error('Failed to mark all as read'); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotification(id);
      setNotifications(prev => prev.filter(n => n._id !== id));
    } catch { toast.error('Failed to delete'); }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm('Delete all notifications?')) return;
    try {
      await deleteAllNotifications();
      setNotifications([]);
      toast.success('All notifications cleared');
    } catch { toast.error('Failed to delete all'); }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="page-content">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        <div className="action-row">
          {unreadCount > 0 && (
            <button className="btn btn-sm btn-outline" onClick={handleMarkAllRead}>
              <CheckCheck size={15} /> Mark All Read
            </button>
          )}
          {notifications.length > 0 && (
            <button className="btn btn-sm btn-danger" onClick={handleDeleteAll}>
              <Trash size={15} /> Clear All
            </button>
          )}
        </div>
      </div>

      <div className="filter-bar">
        <button className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter('all')}>
          All
        </button>
        <button className={`btn btn-sm ${filter === 'unread' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter('unread')}>
          Unread {unreadCount > 0 && <span style={{ marginLeft: 4, background: 'rgba(255,255,255,0.2)', borderRadius: '50%', width: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>{unreadCount}</span>}
        </button>
      </div>

      <div className="card">
        {loading ? (
          <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
        ) : notifications.length === 0 ? (
          <div className="empty-state">
            <BellOff size={48} className="empty-icon" />
            <p className="empty-title">No notifications</p>
            <p className="empty-desc">{filter === 'unread' ? 'No unread notifications' : "You're all caught up!"}</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {notifications.map(n => {
              const color = typeColors[n.type?.toLowerCase()] || typeColors.default;
              return (
                <div key={n._id} className={`notif-item ${!n.isRead ? 'unread' : ''}`}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Bell size={16} style={{ color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <p className="notif-message">{n.message}</p>
                      <span className="notif-time">{new Date(n.createdAt).toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 600, color, textTransform: 'capitalize' }}>{n.type}</span>
                      {!n.isRead && <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 600 }}>• Unread</span>}
                    </div>
                  </div>
                  <div className="action-row" style={{ flexShrink: 0 }}>
                    {!n.isRead && (
                      <button className="btn btn-sm btn-outline btn-icon" onClick={() => handleMarkRead(n._id)} title="Mark as read">
                        <Check size={14} />
                      </button>
                    )}
                    <button className="btn btn-sm btn-danger btn-icon" onClick={() => handleDelete(n._id)} title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
