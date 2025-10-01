// Minimal Express app: in-memory tasks, EJS view, env/config support
require('dotenv').config();
const path = require('path');
const express = require('express');
const config = require('config');

const app = express();
const PORT = process.env.PORT || config.get('port');
const APP_NAME = (config.has('appName') ? config.get('appName') : 'Task Tracker');

// view engine + static assets
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));

// super tiny in-memory store
let tasks = [];
let nextId = 1;

// routes
app.get('/', (req, res) => {
  res.render('index', { tasks, appName: APP_NAME });
});

app.post('/tasks', (req, res) => {
  const title = (req.body.title || '').trim();
  if (title) {
    tasks.unshift({ id: nextId++, title, done: false });
  }
  res.redirect('/');
});

app.post('/tasks/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));
  res.redirect('/');
});

app.post('/tasks/:id/delete', (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.redirect('/');
});

// start
app.listen(PORT, () => {
  console.log(`${APP_NAME} running on http://localhost:${PORT}`);
});
