const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const rootIndex = path.join(__dirname, 'index.html');
const publicDir = path.join(__dirname, 'public');
const publicIndex = path.join(publicDir, 'index.html');

app.use(express.static(__dirname));
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
}

app.get('*', (req, res) => {
  if (fs.existsSync(rootIndex)) {
    return res.sendFile(rootIndex);
  }
  if (fs.existsSync(publicIndex)) {
    return res.sendFile(publicIndex);
  }
  return res.status(404).send('index.html not found');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`REDSOFTWAREGAME Web Service listening on port ${PORT}`);
});
