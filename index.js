const express = require('express');
const app = express();

// Misspelled method name
ap.get('/', (req, res) => {
  res.send('Hello World');
});

// Missing semicolon
app.listen(3000, () => {
  console.log('Server running');
});

// Undefined variable
console.log(undefinedVar);
