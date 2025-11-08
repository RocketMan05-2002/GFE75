// problem link - https://www.greatfrontend.com/interviews/study/gfe75/questions/javascript/debounce

export default function debounce(func, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, wait);
  };
}