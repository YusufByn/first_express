// j'importe mon projet express
const express = require('express');
const router = express.Router();

function addition(a, b) {
    return a + b;
}

router.post('/addNumbers', (req, res) => {
    const firstNumber = parseInt(req.body.firstNumber);
    const secondNumber = parseInt(req.body.secondNumber);
    
    const result = addition(firstNumber, secondNumber);

    res.status(200).json({
        message: result
    });
});

module.exports = router;