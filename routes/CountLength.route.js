// j'importe mon projet express
const express = require('express');
const router = express.Router();


router.post('/CountLength', (req, res) => {

    const text = req.body.str;
    console.log(text);
    let result = '';

    if (text) {
        result = text.length
    } else {
        result = "y'a une erreur la"
    }

    res.status(200).json({

        message: "le text fait " + result + " de caracs",
        
        }    
    );
});



module.exports = router;