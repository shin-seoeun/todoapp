import { useState, useEffect } from 'react';

/**
 * 로컬스토리지와 동기화되는 상태 관리 훅
 * @param {string} key - 로컬스토리지 키
 * @param {any} initialValue - 초기값
 * @returns {[any, function]} - [값, 설정 함수]
 */
export const useLocalStorage = (key, initialValue) => {
  // 로컬스토리지에서 초기값 로드
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  // 값이 변경될 때마다 로컬스토리지에 저장
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
