const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", { result: null, error: null, form: {} });
});

app.get("/submit", (req, res) => res.redirect("/"));

app.post("/submit", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const response = await fetch(`${BACKEND_URL}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    const data = await response.json();

    if (!response.ok) {
      return res.render("index", { result: null, error: data.error || "Request failed", form: req.body });
    }
    res.render("index", { result: data, error: null, form: {} });
  } catch (err) {
    res.render("index", { result: null, error: "Could not reach the Flask backend.", form: req.body });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend running on port ${PORT}, backend at ${BACKEND_URL}`);
});