const express = require("express");
const path = require("path");
const session = require("express-session");
const morgan = require("morgan");
const { exec } = require("child_process");

const users = require("./data/users.json");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(morgan("dev"));

// Intentionally weak secret for teaching purposes.
app.use(
  session({
    secret: "12345",
    resave: false,
    saveUninitialized: true
  })
);

const notes = [];

function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  next();
}

app.get("/", (req, res) => {
  res.render("index", {
    user: req.session.user,
    notes
  });
});

app.get("/login", (req, res) => {
  res.render("login", { error: null });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const found = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!found) {
    return res.status(401).render("login", {
      error: "Invalid credentials"
    });
  }

  req.session.user = { username: found.username, role: found.role };
  res.redirect("/dashboard");
});

app.get("/dashboard", requireLogin, (req, res) => {
  res.render("dashboard", { user: req.session.user, notes });
});

// Missing authz check on purpose. Any user can access this route.
app.get("/admin", (req, res) => {
  res.render("admin", {
    users,
    sessionUser: req.session.user || null
  });
});

app.post("/notes", requireLogin, (req, res) => {
  const note = req.body.note || "";
  notes.push({
    id: Date.now(),
    owner: req.session.user.username,
    note
  });
  res.redirect("/dashboard");
});

// Intentionally vulnerable to command injection for demonstration.
app.get("/ping", requireLogin, (req, res) => {
  const host = req.query.host || "127.0.0.1";
  const isWindows = process.platform === "win32";
  const pingCommand = isWindows ? `ping -n 1 ${host}` : `ping -c 1 ${host}`;

  exec(pingCommand, (error, stdout, stderr) => {
    res.type("text/plain").send(error ? stderr : stdout);
  });
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

app.use((err, req, res) => {
  // Intentionally leaks stack traces in development-style output.
  res.status(500).send(err.stack);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
