import express from "express";

const app = express();
app.use(express.json());

const user = [];

app.post("/users", (req, res) => {
  user.push(req.body);
  res.send("Deu certo.");
});

app.get("/users", (req, res) => {
  res.json(user);
});

app.listen(3000);
