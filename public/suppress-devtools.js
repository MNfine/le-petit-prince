// Custom script to completely suppress DevTools notifications
(function() {
  'use strict';
  
  // Override React's error handling
  if (typeof window !== 'undefined') {
    // Suppress React errors
    const originalConsoleError = console.error;
    console.error = function(...args) {
      const message = args[0]?.toString() || '';
      
      // List of patterns to suppress
      if (
        message.includes('Warning: ') ||
        message.includes('Hydration failed') ||
        message.includes('Text content does not match') ||
        message.includes('suppressHydrationWarning') ||
        message.includes('useLayoutEffect') ||
        message.includes('validateDOMNesting') ||
        message.includes('React does not recognize') ||
        message.includes('data-reactroot') ||
        message.includes('nextjs') ||
        message.includes('Next.js')
      ) {
        return; // Don't log these messages
      }
      
      originalConsoleError.apply(console, args);
    };

    // Suppress NextJS toast notifications
    const style = document.createElement('style');
    style.textContent = `
      div[data-nextjs-toast],
      div[data-nextjs-toast-wrapper],
      div[data-next-badge-root="true"],
      div[data-nextjs-toast-wrapper="true"],
      div[id*="nextjs"],
      nextjs-portal,
      #__next-dev-error-overlay {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        position: absolute !important;
        left: -9999px !important;
        top: -9999px !important;
      }
    `;
    document.head.appendChild(style);

    // Remove elements periodically
    setInterval(() => {
      const selectors = [
        'div[data-nextjs-toast]',
        'div[data-nextjs-toast-wrapper]',
        'div[data-next-badge-root="true"]',
        'nextjs-portal'
      ];
      
      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => el.remove());
      });
    }, 100);
  }
})();
