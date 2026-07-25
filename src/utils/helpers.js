/**
 * Utility helper functions
 */

/**
 * Format date string into standard display format
 * @param {string} dateString
 * @returns {string}
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric'
  });
};

/**
 * Smoothly scroll to target element ID
 * @param {string} elementId
 */
export const scrollToSection = (elementId) => {
  const elem = document.getElementById(elementId);
  if (elem) {
    elem.scrollIntoView({ behavior: 'smooth' });
  }
};
