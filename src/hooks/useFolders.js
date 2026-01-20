import { useLocalStorage } from './useLocalStorage';

// 기본 폴더 데이터
const defaultFolders = [
  { id: 'work', name: '업무', color: '#FFD6E8' },
  { id: 'personal', name: '개인', color: '#D6E8FF' },
  { id: 'study', name: '공부', color: '#D6FFE8' }
];

/**
 * 폴더 관리를 위한 커스텀 훅
 */
export const useFolders = () => {
  const [folders, setFolders] = useLocalStorage('todo-folders', defaultFolders);

  // 폴더 추가
  const addFolder = (name, color) => {
    const newFolder = {
      id: Date.now().toString(),
      name,
      color
    };
    setFolders([...folders, newFolder]);
    return newFolder;
  };

  // 폴더 수정
  const updateFolder = (id, updates) => {
    setFolders(folders.map(folder => 
      folder.id === id ? { ...folder, ...updates } : folder
    ));
  };

  // 폴더 삭제
  const deleteFolder = (id) => {
    setFolders(folders.filter(folder => folder.id !== id));
  };

  // ID로 폴더 찾기
  const getFolderById = (id) => {
    return folders.find(folder => folder.id === id);
  };

  return {
    folders,
    addFolder,
    updateFolder,
    deleteFolder,
    getFolderById
  };
};
