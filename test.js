const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('مرحبا بالعالم! السيرفر شغال ✅');
});

app.listen(port, () => {
  console.log(`🚀 السيرفر شغال على http://localhost:${port}`);
});