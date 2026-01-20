import { useLocalStorage } from './useLocalStorage';

/**
 * 할일 관리를 위한 커스텀 훅
 */
export const useTodos = () => {
  const [todos, setTodos] = useLocalStorage('todo-items', []);

  // 할일 추가
  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now().toString(),
      title: todoData.title,
      memo: todoData.memo || '',
      dueDate: todoData.dueDate || '',
      dueTime: todoData.dueTime || '',
      folderId: todoData.folderId || '',
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
    return newTodo;
  };

  // 할일 수정
  const updateTodo = (id, updates) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  // 할일 삭제
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 할일 완료 토글
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // ID로 할일 찾기
  const getTodoById = (id) => {
    return todos.find(todo => todo.id === id);
  };

  // 폴더별 할일 필터링
  const getTodosByFolder = (folderId) => {
    if (!folderId) return todos;
    return todos.filter(todo => todo.folderId === folderId);
  };

  // 완료되지 않은 할일만 필터링
  const getIncompleteTodos = () => {
    return todos.filter(todo => !todo.completed);
  };

  // 완료된 할일만 필터링
  const getCompletedTodos = () => {
    return todos.filter(todo => todo.completed);
  };

  return {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    getTodoById,
    getTodosByFolder,
    getIncompleteTodos,
    getCompletedTodos
  };
};
