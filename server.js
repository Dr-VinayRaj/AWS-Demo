const express = require('express');
const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h2>Simple Dynamic App</h2>
    <form method="POST" action="/submit">
      <input name="name" placeholder="Enter name"/>
      <button type="submit">Submit</button>
    </form>
  `);
});

// Handle form
app.post('/submit', express.urlencoded({ extended: true }), (req, res) => {
  res.send(`<h3>Hello, ${req.body.name} 👋</h3>`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));