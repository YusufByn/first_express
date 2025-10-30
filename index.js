// j'importe mon projet express
const express = require('express');

// création de l'application
const app = express();

const cors = require('cors');

// tu dois utiliser le epxress.json sinon ce sera undefinied
// middleware qui parse le json
app.use(express.json());
// middleware qui cors quoi
app.use(cors());

// listen est une mthod dans app
// elle me permet de lancer mon serveur
app.listen(3000, ()=> {

    console.log("ce message est pour m'informer que mon serveur est lancé sur le port 3000");
    
})


// ERROR 404
// app.use((req, res) => {
//     res.status(404).json({
//         message: 'page non existante',
//         path: req.originalUrl
//     });
// })

// IMPORTER LES ROUTES
const tableauRouter = require('./routes/tableau.route');
const addDataRouter = require('./routes/addData.route');
const pairOrNotRouter = require('./routes/pairOrNot.route');
const CountLength = require('./routes/CountLength.route');
const addNumbers = require('./routes/addNumbers.route');
const CheckPassword = require('./routes/CheckPassword.route');

// Activation des routes
app.use('/', tableauRouter);
app.use('/', addDataRouter);
app.use('/', pairOrNotRouter);
app.use('/', CountLength);
app.use('/', addNumbers);
app.use('/', CheckPassword);


