import TodoItem from './TodoItem';

const TodoList = ({ todos, folders, onToggle, onEdit, onDelete }) => {
  const getFolderById = (folderId) => {
    return folders.find(f => f.id === folderId);
  };

  if (todos.length === 0) {
    return (
      <div style={styles.emptyState}>
        <div style={styles.emptyIcon}>📝</div>
        <p style={styles.emptyText}>할일이 없습니다.</p>
        <p style={styles.emptySubtext}>새로운 할일을 추가해보세요!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          folder={getFolderById(todo.folderId)}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '16px',
  },
  emptyText: {
    fontSize: '18px',
    fontWeight: '500',
    color: '#2C3E50',
    margin: '0 0 8px 0',
  },
  emptySubtext: {
    fontSize: '14px',
    color: '#6C757D',
    margin: 0,
  },
};

export default TodoList;
