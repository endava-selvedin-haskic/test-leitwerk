import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/", (_request, response) => {
  response.json({ message: "Hello AI World", status: 200 });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
