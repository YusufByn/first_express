// j'importe mon projet express
const express = require('express');
const router = express.Router();

// route post qui verifie la longueur de text
router.post('/CountLength', (req, res) => {

    // variable text qui est égal à notre body dans la request et je lui donne la key de str
    const text = req.body.str;
    // log de text dans le cmder
    console.log(text);
    // variable result initialisé à vide
    let result = '';

    // condition, si y'a du text on compte sinon c'est vide
    if (text) {
        result = text.length
    } else {
        result = "y'a une erreur la"
    }

    // dans response on met le status 200 et on le json avec le msg
    res.status(200).json({

        message: "le text fait " + result + " de caracs",
        
        }    
    );
});

// on exporte
module.exports = router;