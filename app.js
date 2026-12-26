const express = require('express');
const app = express();
const notes = ['Check the app locally', 'Compare the container response'];

app.use((req, res, next) => {
  res.on('finish', () => console.log(req.method, req.path, res.statusCode));
  next();
});

app.get('/', (req, res) => {
  res.send('<h1>Welcome to DevDeploy</h1><a href="/notes">Notes</a> | <a href="/health">Health</a>');
});

app.get('/notes', (req, res) => res.json(notes));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(8000, '0.0.0.0', () => console.log('DevDeploy listening on port 8000'));
