// j'importe mon projet express
const express = require('express');
const router = express.Router();

// route post qui verifie si pair ou non
router.post('/pairOrNot', (req, res) => {

    // variable nombre qui est egal a au body dans la request et je lui donne la key number
    const number = parseInt(req.body.number);
    console.log(number);
    let result = '';

    // condition si nombre blabla pair ou impair
    if (number % 2 == 0) {
        result = 'pair'
    } else {
        result = 'impair'
    }

    // dans la response status 200 puis on le json
    res.status(200).json({

        message: "le nombre " + number + " est " + result,
        
        }
        
    );
});



module.exports = router;

