/**
 * 날짜 분류 및 포맷팅 유틸리티 함수들
 */

/**
 * 날짜를 YYYY-MM-DD 형식으로 포맷
 */
export const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * 오늘 날짜를 YYYY-MM-DD 형식으로 반환
 */
export const getTodayString = () => {
  return formatDate(new Date());
};

/**
 * 날짜가 오늘인지 확인
 */
export const isToday = (dateString) => {
  if (!dateString) return false;
  return dateString === getTodayString();
};

/**
 * 날짜가 이번 주(오늘부터 7일) 내에 있는지 확인
 */
export const isThisWeek = (dateString) => {
  if (!dateString) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const date = new Date(dateString);
  date.setHours(0, 0, 0, 0);
  
  const diffTime = date - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays >= 0 && diffDays <= 7;
};

/**
 * 날짜가 나중에(7일 이후 또는 날짜 없음)인지 확인
 */
export const isLater = (dateString) => {
  if (!dateString) return true;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const date = new Date(dateString);
  date.setHours(0, 0, 0, 0);
  
  const diffTime = date - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays > 7;
};

/**
 * 할일을 카테고리별로 분류
 */
export const categorizeTodo = (todo) => {
  if (!todo.dueDate) return 'later';
  
  if (isToday(todo.dueDate)) return 'today';
  if (isThisWeek(todo.dueDate)) return 'week';
  return 'later';
};

/**
 * 날짜를 한국어 형식으로 표시 (예: 2026년 1월 20일)
 */
export const formatDateKorean = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  return `${year}년 ${month}월 ${day}일`;
};

/**
 * 요일을 한국어로 반환
 */
export const getDayOfWeekKorean = (dateString) => {
  if (!dateString) return '';
  
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const date = new Date(dateString);
  return days[date.getDay()];
};

/**
 * 날짜와 시간을 한국어 형식으로 표시
 */
export const formatDateTimeKorean = (dateString, timeString) => {
  let result = formatDateKorean(dateString);
  
  if (dateString) {
    result += ` (${getDayOfWeekKorean(dateString)})`;
  }
  
  if (timeString) {
    result += ` ${timeString}`;
  }
  
  return result;
};
