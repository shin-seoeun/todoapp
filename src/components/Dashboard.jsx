import { formatDateKorean, getDayOfWeekKorean, isToday } from '../utils/dateHelpers';

const Dashboard = ({ todos, folders, onTodoClick }) => {
  const today = new Date();
  const todayString = formatDateKorean(today.toISOString().split('T')[0]);
  const dayOfWeek = getDayOfWeekKorean(today.toISOString().split('T')[0]);
  
  // 오늘의 할일 필터링
  const todayTodos = todos.filter(todo => isToday(todo.dueDate));
  const completedCount = todayTodos.filter(todo => todo.completed).length;
  const totalCount = todayTodos.length;
  
  // 최대 5개까지만 표시
  const displayTodos = todayTodos.slice(0, 5);
  
  const getFolderColor = (folderId) => {
    const folder = folders.find(f => f.id === folderId);
    return folder ? folder.color : '#E0E0E0';
  };

  return (
    <div style={styles.dashboard}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>오늘의 일정</h2>
          <p style={styles.date}>{todayString} ({dayOfWeek}요일)</p>
        </div>
        <div style={styles.stats}>
          <span style={styles.statsText}>
            {completedCount} / {totalCount} 완료
          </span>
        </div>
      </div>
      
      {displayTodos.length === 0 ? (
        <div style={styles.emptyState}>
          <p>오늘 예정된 할일이 없습니다.</p>
        </div>
      ) : (
        <div style={styles.todoList}>
          {displayTodos.map(todo => (
            <div
              key={todo.id}
              style={{
                ...styles.todoItem,
                opacity: todo.completed ? 0.6 : 1
              }}
              onClick={() => onTodoClick && onTodoClick(todo)}
            >
              <div style={styles.todoContent}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={(e) => e.stopPropagation()}
                  style={styles.checkbox}
                />
                <span style={{
                  ...styles.todoTitle,
                  textDecoration: todo.completed ? 'line-through' : 'none'
                }}>
                  {todo.title}
                </span>
              </div>
              <div style={styles.todoMeta}>
                {todo.dueTime && (
                  <span style={styles.time}>{todo.dueTime}</span>
                )}
                {todo.folderId && (
                  <span
                    style={{
                      ...styles.folderTag,
                      backgroundColor: getFolderColor(todo.folderId)
                    }}
                  >
                    {folders.find(f => f.id === todo.folderId)?.name}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {todayTodos.length > 5 && (
        <div style={styles.moreInfo}>
          그 외 {todayTodos.length - 5}개의 할일이 더 있습니다.
        </div>
      )}
    </div>
  );
};

const styles = {
  dashboard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#2C3E50',
    margin: '0 0 8px 0',
  },
  date: {
    fontSize: '14px',
    color: '#6C757D',
    margin: 0,
  },
  stats: {
    backgroundColor: '#F8F9FA',
    padding: '8px 16px',
    borderRadius: '20px',
  },
  statsText: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#4A90E2',
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#6C757D',
  },
  todoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  todoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: '#F8F9FA',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  todoContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  },
  todoTitle: {
    fontSize: '15px',
    color: '#2C3E50',
  },
  todoMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  time: {
    fontSize: '13px',
    color: '#6C757D',
  },
  folderTag: {
    fontSize: '12px',
    padding: '4px 12px',
    borderRadius: '12px',
    fontWeight: '500',
    color: '#2C3E50',
  },
  moreInfo: {
    marginTop: '12px',
    textAlign: 'center',
    fontSize: '13px',
    color: '#6C757D',
  },
};

export default Dashboard;
