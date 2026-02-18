const generateEmail = (prefix) => {
  const timestamp = Date.now();
  return `${prefix}+${timestamp}@example.com`;
};

module.exports = { generateEmail };
