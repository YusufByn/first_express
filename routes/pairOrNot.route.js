// j'importe mon projet express
const express = require('express');
const router = express.Router();


router.post('/pairOrNot', (req, res) => {

    
    const number = req.body.number;
    console.log(number);
    let result = '';

    if (number % 2 == 0) {
        result = 'pair'
    } else {
        result = 'impair'
    }

    res.status(200).json({

        message: "le nombre " + number + " est " + result,
        
        }
        
    );
});



module.exports = router;

