import { useState } from 'react';

const FolderManager = ({ folders, onAdd, onUpdate, onDelete, onClose }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', color: '#FFD6E8' });

  const predefinedColors = [
    '#FFD6E8', '#D6E8FF', '#D6FFE8', '#FFE8D6',
    '#E8D6FF', '#FFFFD6', '#FFD6D6', '#D6FFF5'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('폴더 이름을 입력해주세요.');
      return;
    }

    if (editingId) {
      onUpdate(editingId, formData);
      setEditingId(null);
    } else {
      onAdd(formData.name, formData.color);
      setIsAdding(false);
    }
    
    setFormData({ name: '', color: '#FFD6E8' });
  };

  const handleEdit = (folder) => {
    setEditingId(folder.id);
    setFormData({ name: folder.name, color: folder.color });
    setIsAdding(false);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', color: '#FFD6E8' });
  };

  const handleDelete = (id) => {
    if (window.confirm('이 폴더를 삭제하시겠습니까? 폴더에 속한 할일은 유지됩니다.')) {
      onDelete(id);
    }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>폴더 관리</h2>
          <button onClick={onClose} style={styles.closeButton}>
            ✕
          </button>
        </div>

        <div style={styles.content}>
          <div style={styles.folderList}>
            {folders.map(folder => (
              <div key={folder.id} style={styles.folderItem}>
                <div style={styles.folderInfo}>
                  <div
                    style={{
                      ...styles.colorBox,
                      backgroundColor: folder.color
                    }}
                  />
                  <span style={styles.folderName}>{folder.name}</span>
                </div>
                <div style={styles.folderActions}>
                  <button
                    onClick={() => handleEdit(folder)}
                    style={styles.actionButton}
                    title="수정"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(folder.id)}
                    style={styles.actionButton}
                    title="삭제"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {(isAdding || editingId) && (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>폴더 이름</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="폴더 이름"
                  style={styles.input}
                  autoFocus
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>색상</label>
                <div style={styles.colorPicker}>
                  {predefinedColors.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      style={{
                        ...styles.colorOption,
                        backgroundColor: color,
                        border: formData.color === color ? '3px solid #4A90E2' : '2px solid #E0E0E0'
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div style={styles.buttonGroup}>
                <button type="button" onClick={handleCancel} style={styles.cancelButton}>
                  취소
                </button>
                <button type="submit" style={styles.submitButton}>
                  {editingId ? '수정' : '추가'}
                </button>
              </div>
            </form>
          )}

          {!isAdding && !editingId && (
            <button
              onClick={() => setIsAdding(true)}
              style={styles.addButton}
            >
              + 새 폴더 추가
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '24px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '90vh',
    overflow: 'auto',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  title: {
    margin: 0,
    fontSize: '22px',
    fontWeight: '600',
    color: '#2C3E50',
  },
  closeButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#6C757D',
    padding: '0',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  folderList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  folderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: '#F8F9FA',
    borderRadius: '8px',
  },
  folderInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  colorBox: {
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    border: '1px solid #E0E0E0',
  },
  folderName: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#2C3E50',
  },
  folderActions: {
    display: 'flex',
    gap: '8px',
  },
  actionButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    padding: '16px',
    backgroundColor: '#F8F9FA',
    borderRadius: '8px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#2C3E50',
  },
  input: {
    padding: '12px',
    fontSize: '15px',
    border: '1px solid #E0E0E0',
    borderRadius: '8px',
    outline: 'none',
  },
  colorPicker: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
  },
  colorOption: {
    width: '100%',
    aspectRatio: '1',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
  },
  cancelButton: {
    flex: 1,
    padding: '12px',
    fontSize: '15px',
    fontWeight: '500',
    border: '1px solid #E0E0E0',
    borderRadius: '8px',
    backgroundColor: '#FFFFFF',
    color: '#6C757D',
    cursor: 'pointer',
  },
  submitButton: {
    flex: 1,
    padding: '12px',
    fontSize: '15px',
    fontWeight: '500',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#4A90E2',
    color: '#FFFFFF',
    cursor: 'pointer',
  },
  addButton: {
    width: '100%',
    padding: '12px',
    fontSize: '15px',
    fontWeight: '500',
    border: '2px dashed #4A90E2',
    borderRadius: '8px',
    backgroundColor: 'transparent',
    color: '#4A90E2',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default FolderManager;
