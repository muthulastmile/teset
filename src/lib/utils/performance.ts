// ```typescript
// // Debounce function for performance optimization
// export function debounce<T extends (...args: any[]) => any>(
//   func: T,
//   wait: number
// ): (...args: Parameters<T>) => void {
//   let timeout: NodeJS.Timeout;

//   return function executedFunction(...args: Parameters<T>) {
//     const later = () => {
//       clearTimeout(timeout);
//       func(...args);
//     };

//     clearTimeout(timeout);
//     timeout = setTimeout(later, wait);
//   };
// }

// // Throttle function for performance optimization
// export function throttle<T extends (...args: any[]) => any>(
//   func: T,
//   limit: number
// ): (...args: Parameters<T>) => void {
//   let inThrottle: boolean;

//   return function executedFunction(...args: Parameters<T>) {
//     if (!inThrottle) {
//       func(...args);
//       inThrottle = true;
//       setTimeout(() => inThrottle = false, limit);
//     }
//   };
// }

// // Memoize function for expensive computations
// export function memoize<T extends (...args: any[]) => any>(
//   func: T
// ): (...args: Parameters<T>) => ReturnType<T> {
//   const cache = new Map();

//   return function memoized(...args: Parameters<T>): ReturnType<T> {
//     const key = JSON.stringify(args);
//     if (cache.has(key)) {
//       return cache.get(key);
//     }

//     const result = func(...args);
//     cache.set(key, result);
//     return result;
//   };
// }

// // Intersection Observer utility for lazy loading
// export function createIntersectionObserver(
//   callback: IntersectionObserverCallback,
//   options: IntersectionObserverInit = {}
// ): IntersectionObserver {
//   return new IntersectionObserver(callback, {
//     root: null,
//     rootMargin: '50px',
//     threshold: 0,
//     ...options,
//   });
// }
// ```
