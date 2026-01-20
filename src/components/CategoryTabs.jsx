const CategoryTabs = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: 'today', label: '오늘', icon: '📅' },
    { id: 'week', label: '이번주', icon: '📆' },
    { id: 'later', label: '나중에', icon: '📋' }
  ];

  return (
    <div style={styles.container}>
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          style={{
            ...styles.tab,
            ...(activeCategory === category.id ? styles.activeTab : styles.inactiveTab)
          }}
        >
          <span style={styles.icon}>{category.icon}</span>
          <span style={styles.label}>{category.label}</span>
        </button>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  tab: {
    flex: 1,
    minWidth: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px 20px',
    borderRadius: '10px',
    border: 'none',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    outline: 'none',
  },
  activeTab: {
    backgroundColor: '#4A90E2',
    color: '#FFFFFF',
    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
  },
  inactiveTab: {
    backgroundColor: '#F8F9FA',
    color: '#6C757D',
  },
  icon: {
    fontSize: '18px',
  },
  label: {
    fontSize: '15px',
  },
};

export default CategoryTabs;
