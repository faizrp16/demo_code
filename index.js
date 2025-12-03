/**
 * Demo Code - Main Entry Point
 * 
 * This is a basic Node.js application with a placeholder function.
 * Add your application logic here.
 */

/**
 * Placeholder function - Replace with your own logic
 * @param {string} message - A message to display
 * @returns {string} The formatted message
 */
function greet(message) {
  return `Hello, ${message}!`;
}

// Example usage
if (require.main === module) {
  console.log(greet('World'));
}

module.exports = { greet };
