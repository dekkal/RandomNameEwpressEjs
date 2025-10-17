const express = require('express');
const path = require('path');
const app = express();


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(__dirname+"/public"));
// 2Middleware pour lire les formulaires
app.use(express.urlencoded({ extended: true }));

//    Tableau de noms
const names = ['Dyhia', 'Dekkal', 'Mila', 'Leïla', 'Ilyas', 'Inès', 'Omar', 'Nora'];


let lastGeneratedName = '—';

app.get('/', (req, res) => {
  res.render('index', { randomName: lastGeneratedName });
});


app.post('/generate', (req, res) => {
  const randomName = names[Math.floor(Math.random() * names.length)];
  lastGeneratedName = randomName;
  res.redirect('/');
});


const PORT = 3000;
app.listen(PORT, () => console.log(` Serveur en ligne sur http://localhost:${PORT}`));
