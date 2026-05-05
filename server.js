const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Mon App Cloud 🚀</h1><p>Déployée avec succès !</p>');
});

app.listen(port, () => {
  console.log(`Serveur démarré sur le port ${port}`);
});