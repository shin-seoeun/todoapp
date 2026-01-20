import { formatDateTimeKorean } from '../utils/dateHelpers';

const TodoItem = ({ todo, folder, onToggle, onEdit, onDelete }) => {
  const handleToggle = (e) => {
    e.stopPropagation();
    onToggle(todo.id);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(todo);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('이 할일을 삭제하시겠습니까?')) {
      onDelete(todo.id);
    }
  };

  return (
    <div style={{
      ...styles.container,
      opacity: todo.completed ? 0.7 : 1
    }}>
      <div style={styles.mainContent}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          style={styles.checkbox}
        />
        
        <div style={styles.content}>
          <h3 style={{
            ...styles.title,
            textDecoration: todo.completed ? 'line-through' : 'none'
          }}>
            {todo.title}
          </h3>
          
          {todo.memo && (
            <p style={styles.memo}>{todo.memo}</p>
          )}
          
          <div style={styles.metadata}>
            {(todo.dueDate || todo.dueTime) && (
              <span style={styles.dateTime}>
                🕐 {formatDateTimeKorean(todo.dueDate, todo.dueTime)}
              </span>
            )}
            
            {folder && (
              <span
                style={{
                  ...styles.folderTag,
                  backgroundColor: folder.color
                }}
              >
                {folder.name}
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div style={styles.actions}>
        <button
          onClick={handleEdit}
          style={styles.editButton}
          title="수정"
        >
          ✏️
        </button>
        <button
          onClick={handleDelete}
          style={styles.deleteButton}
          title="삭제"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: '10px',
    padding: '16px',
    marginBottom: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid #F0F0F0',
  },
  mainContent: {
    display: 'flex',
    gap: '12px',
    flex: 1,
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    marginTop: '2px',
    flexShrink: 0,
  },
  content: {
    flex: 1,
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '16px',
    fontWeight: '500',
    color: '#2C3E50',
  },
  memo: {
    margin: '0 0 12px 0',
    fontSize: '14px',
    color: '#6C757D',
    lineHeight: '1.5',
  },
  metadata: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  dateTime: {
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
  actions: {
    display: 'flex',
    gap: '8px',
    flexShrink: 0,
  },
  editButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '4px',
    transition: 'background-color 0.2s ease',
  },
  deleteButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '4px',
    transition: 'background-color 0.2s ease',
  },
};

export default TodoItem;
