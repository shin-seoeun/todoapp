const FolderSidebar = ({ 
  folders, 
  todos, 
  selectedFolder, 
  onSelectFolder, 
  onManageFolders,
  isMobileMenuOpen,
  onCloseMobileMenu 
}) => {
  const getTodoCount = (folderId) => {
    if (!folderId) return todos.length;
    return todos.filter(todo => todo.folderId === folderId).length;
  };

  const handleFolderClick = (folderId) => {
    onSelectFolder(folderId);
    if (onCloseMobileMenu) {
      onCloseMobileMenu();
    }
  };

  return (
    <>
      {/* 모바일 오버레이 */}
      {isMobileMenuOpen && (
        <div style={styles.mobileOverlay} onClick={onCloseMobileMenu} />
      )}
      
      <div style={{
        ...styles.sidebar,
        ...(isMobileMenuOpen ? styles.sidebarMobileOpen : {})
      }}>
        <div style={styles.header}>
          <h2 style={styles.title}>📁 폴더</h2>
          {isMobileMenuOpen && (
            <button onClick={onCloseMobileMenu} style={styles.closeButton}>
              ✕
            </button>
          )}
        </div>

        <div style={styles.folderList}>
          {/* 전체 보기 */}
          <button
            onClick={() => handleFolderClick(null)}
            style={{
              ...styles.folderItem,
              ...(selectedFolder === null ? styles.folderItemActive : {})
            }}
          >
            <div style={styles.folderInfo}>
              <span style={styles.folderIcon}>📋</span>
              <span style={styles.folderName}>전체</span>
            </div>
            <span style={styles.todoCount}>{getTodoCount(null)}</span>
          </button>

          {/* 폴더 목록 */}
          {folders.map(folder => (
            <button
              key={folder.id}
              onClick={() => handleFolderClick(folder.id)}
              style={{
                ...styles.folderItem,
                ...(selectedFolder === folder.id ? styles.folderItemActive : {})
              }}
            >
              <div style={styles.folderInfo}>
                <div
                  style={{
                    ...styles.colorDot,
                    backgroundColor: folder.color
                  }}
                />
                <span style={styles.folderName}>{folder.name}</span>
              </div>
              <span style={styles.todoCount}>{getTodoCount(folder.id)}</span>
            </button>
          ))}
        </div>

        {/* 폴더 관리 버튼 */}
        <button onClick={onManageFolders} style={styles.manageButton}>
          ⚙️ 폴더 관리
        </button>
      </div>
    </>
  );
};

const styles = {
  mobileOverlay: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'block',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 998,
    }
  },
  sidebar: {
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    padding: '20px',
    height: 'fit-content',
    position: 'sticky',
    top: '20px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    transition: 'transform 0.3s ease',
  },
  sidebarMobileOpen: {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '100vh',
    width: '280px',
    borderRadius: '0',
    zIndex: 999,
    transform: 'translateX(0)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: 0,
    fontSize: '20px',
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
  },
  folderList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '16px',
  },
  folderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'left',
    width: '100%',
  },
  folderItemActive: {
    backgroundColor: '#E8F4FF',
  },
  folderInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  folderIcon: {
    fontSize: '18px',
  },
  colorDot: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: '2px solid #FFFFFF',
    boxShadow: '0 0 0 1px #E0E0E0',
  },
  folderName: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#2C3E50',
  },
  todoCount: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#6C757D',
    backgroundColor: '#F8F9FA',
    padding: '4px 10px',
    borderRadius: '12px',
  },
  manageButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#F8F9FA',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6C757D',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default FolderSidebar;
