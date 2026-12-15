import express from "express";
import route from "./routes/question.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));
app.use("/api/question", route);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});