// Import express and type definitions for requests and responses
import express, { Request, Response } from "express";

const apiAuth = require('./middleware/auth');
const app = express(); // Create an Express application to handle routing and middleware
const port = Number(process.env.PORT) || 3000;

/**
 * Composes a response object
 * @param message - The response message
 * @param status - The response status code
 * @returns An object containing the message and status
 */
function composeResponse(message: string, status: number) {
  return { message, status };
}

import { isValidName } from './validators';
import { encodeName } from './helpers';

/**
 * Root endpoint that greets the world or a given name
 * Validates and encodes the provided name query parameter
 *
 * @route GET /
 * @param request - Express request object
 * @param response - Express response object
 */
app.use(apiAuth); // Use authentication middleware

app.get("/", (request: Request, response: Response) => {
  const name = request.query.name || "AI World"; // Get the name from query parameters or use default

  if (!isValidName(name)) {
    return response.status(400).json({"error": "Name is too long. Maximum length is 50 characters."});
  }

  const message = `Hello ${encodeName(name)} to the AI World`;
  response.json(composeResponse(message, 200));
});

/**
 * Start listening on the specified port
 */
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
