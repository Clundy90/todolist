/* --- Inside setupTests.js --- */

// 1. EXTENDING EXPECT:
// This single import attaches special "DOM-specific" keywords to the 'expect' function.
// Without this, you can only check simple things like 'toBe(5)'.
// With this, you can check 'toBeVisible()', 'toHaveClass()', etc.
import "@testing-library/jest-dom";

/* --- Inside vite.config.js (The 'Manager' of your project) --- */

// 2. THE LINK:
// Your project likely has a section that looks like this:
// test: {
//   globals: true,
//   environment: 'jsdom',
//   setupFiles: './src/setupTests.js', // <--- This tells the computer to ALWAYS run that file first.
// }
