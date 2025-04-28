// ```typescript
// // Image loading optimization
// export function getOptimizedImageUrl(
//   url: string,
//   width: number,
//   quality = 75
// ): string {
//   // Add query parameters for CDN optimization
//   const params = new URLSearchParams({
//     w: width.toString(),
//     q: quality.toString(),
//     auto: 'format',
//   });

//   return `${url}?${params.toString()}`;
// }

// // Lazy load images with Intersection Observer
// export function setupImageLazyLoading(): void {
//   const images = document.querySelectorAll('img[data-src]');

//   const imageObserver = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           const img = entry.target as HTMLImageElement;
//           img.src = img.dataset.src || '';
//           img.removeAttribute('data-src');
//           imageObserver.unobserve(img);
//         }
//       });
//     },
//     {
//       rootMargin: '50px 0px',
//       threshold: 0.1,
//     }
//   );

//   images.forEach((image) => imageObserver.observe(image));
// }

// // Preload critical images
// export function preloadCriticalImages(urls: string[]): void {
//   urls.forEach((url) => {
//     const link = document.createElement('link');
//     link.rel = 'preload';
//     link.as = 'image';
//     link.href = url;
//     document.head.appendChild(link);
//   });
// }
// ```
