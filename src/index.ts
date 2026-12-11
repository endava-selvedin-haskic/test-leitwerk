import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3000;

function composeResponse(message: string, status: number) {
  return { message, status };
}

import { isValidName } from './validators';
import { encodeName } from './helpers';

app.get("/", (request, response) => {
  const name = request.query.name || "AI World";

  if (!isValidName(name)) {
    return response.status(400).json({"error": "Name is too long. Maximum length is 50 characters."});
  }

  const message = `Hello ${encodeName(name)} to the AI World`;
  response.json(composeResponse(message, 200));
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
