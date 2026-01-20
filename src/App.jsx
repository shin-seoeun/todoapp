import { useState, useMemo } from 'react';
import Dashboard from './components/Dashboard';
import CategoryTabs from './components/CategoryTabs';
import FolderSidebar from './components/FolderSidebar';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import FolderManager from './components/FolderManager';
import { useTodos } from './hooks/useTodos';
import { useFolders } from './hooks/useFolders';
import { categorizeTodo } from './utils/dateHelpers';
import './App.css';

function App() {
  // 상태 관리
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo } = useTodos();
  const { folders, addFolder, updateFolder, deleteFolder } = useFolders();
  
  // UI 상태
  const [activeCategory, setActiveCategory] = useState('today');
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [showTodoForm, setShowTodoForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [showFolderManager, setShowFolderManager] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 할일 필터링
  const filteredTodos = useMemo(() => {
    let filtered = todos;

    // 폴더별 필터링
    if (selectedFolder) {
      filtered = filtered.filter(todo => todo.folderId === selectedFolder);
    }

    // 카테고리별 필터링
    filtered = filtered.filter(todo => {
      const category = categorizeTodo(todo);
      return category === activeCategory;
    });

    return filtered;
  }, [todos, selectedFolder, activeCategory]);

  // 할일 저장 핸들러
  const handleSaveTodo = (todoData) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, todoData);
    } else {
      addTodo(todoData);
    }
    setShowTodoForm(false);
    setEditingTodo(null);
  };

  // 할일 수정 핸들러
  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    setShowTodoForm(true);
  };

  // 폴더 관리 핸들러
  const handleAddFolder = (name, color) => {
    addFolder(name, color);
  };

  const handleUpdateFolder = (id, updates) => {
    updateFolder(id, updates);
  };

  const handleDeleteFolder = (id) => {
    deleteFolder(id);
    if (selectedFolder === id) {
      setSelectedFolder(null);
    }
  };

  return (
    <div className="app">
      {/* 헤더 */}
      <header className="app-header">
        <button 
          className="mobile-menu-button"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          ☰
        </button>
        <h1 className="app-title">✨ Todo Manager</h1>
        <button 
          className="add-button"
          onClick={() => {
            setEditingTodo(null);
            setShowTodoForm(true);
          }}
        >
          + 할일 추가
        </button>
      </header>

      {/* 메인 컨텐츠 */}
      <div className="app-content">
        {/* 사이드바 */}
        <aside className="app-sidebar">
          <FolderSidebar
            folders={folders}
            todos={todos}
            selectedFolder={selectedFolder}
            onSelectFolder={setSelectedFolder}
            onManageFolders={() => setShowFolderManager(true)}
            isMobileMenuOpen={isMobileMenuOpen}
            onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
          />
        </aside>

        {/* 메인 영역 */}
        <main className="app-main">
          {/* 대시보드 */}
          <Dashboard
            todos={todos}
            folders={folders}
            onTodoClick={handleEditTodo}
          />

          {/* 카테고리 탭 */}
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* 할일 목록 */}
          <TodoList
            todos={filteredTodos}
            folders={folders}
            onToggle={toggleTodo}
            onEdit={handleEditTodo}
            onDelete={deleteTodo}
          />
        </main>
      </div>

      {/* 모달들 */}
      {showTodoForm && (
        <TodoForm
          todo={editingTodo}
          folders={folders}
          onSave={handleSaveTodo}
          onCancel={() => {
            setShowTodoForm(false);
            setEditingTodo(null);
          }}
        />
      )}

      {showFolderManager && (
        <FolderManager
          folders={folders}
          onAdd={handleAddFolder}
          onUpdate={handleUpdateFolder}
          onDelete={handleDeleteFolder}
          onClose={() => setShowFolderManager(false)}
        />
      )}
    </div>
  );
}

export default App;
