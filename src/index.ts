import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3000;

function composeResponse(message: string, status: number) {
  return { message, status };
}

app.get("/", (_request, response) => {
  response.json(composeResponse("Hello AI World", 200));
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
