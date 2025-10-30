// j'importe mon projet express
const express = require('express');
const router = express.Router();

// // route post qui verifie la longueur de text
router.post('/CheckPassword', (req, res) => {

    // variable text qui est égal à notre body dans la request et je lui donne la key de str
    const firstPassword = req.body.firstPassword;
    const secondPassword = req.body.secondPassword;
    // log de text dans le cmder
    console.log(firstPassword);
    console.log(secondPassword);
    
    // variable result initialisé à vide
    let result = '';

    // condition, si y'a du text on compte sinon c'est vide
    if (firstPassword === secondPassword) {
        result = "super ca marche"
    } else {
        result = "y'a une erreur la, ils ne sont pas identiques"
    }

    // dans response on met le status 200 et on le json avec le msg
    res.status(200).json({

        message: result
        
        }    
    );
});

// on exporte
module.exports = router;

