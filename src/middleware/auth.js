/**
 * Middleware to validate API Key
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
module.exports = (req, res, next) => {
  const apiKey = req.headers['api-key'];
  const validApiKey = process.env.API_KEY; // Set your API Key in environment variables

  if (!apiKey || apiKey !== validApiKey) {
    return res.status(401).json({ error: 'Unauthorized access. Invalid API Key.' });
  }

  next();
};
