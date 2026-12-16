module.exports = (req, res, next) => {
  const apiKey = req.headers['api-key'];
  const validApiKey = process.env.API_KEY; // Set your API Key in environment variables

  if (!apiKey || apiKey !== validApiKey) {
    return res.status(401).json({ error: 'Unauthorized access. Invalid API Key.' });
  }

  next();
};
