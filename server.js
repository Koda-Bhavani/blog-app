const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let blogs = [{ id: 1, title: "Naa Modati Blog", content: "Hello! Idi naa modati blog!" }];

app.get('/', (req, res) => {
  res.send('Backend is Working! Bhavani!');
});

// REGISTER
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Anni fill chey!' });
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Ee email already undi!' });
  const newUser = { id: users.length + 1, name, email, password };
  users.push(newUser);
  res.json({ message: 'Registered Successfully!' });
});

// LOGIN
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(400).json({ message: 'Invalid Email / Password!' });
  res.json({ message: 'Login Success!', user: { name: user.name, email: user.email } });
});

// GET BLOGS
app.get('/api/blogs', (req, res) => {
  res.json(blogs);
});

// CREATE BLOG
app.post('/api/blogs', (req, res) => {
  const newBlog = { id: blogs.length + 1, title: req.body.title, content: req.body.content };
  blogs.push(newBlog);
  res.json(newBlog);
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});