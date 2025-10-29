// j'importe mon projet express
const express = require('express');
const router = express.Router();


router.post('/post', (req, res) => {

    console.log(req.body);
    // on déclare une variable data qui a req.body (request http et body le contenu qu'on envoie)
    const data = req.body;

    console.log('voici les data la', data);
    // notre tableau en json avec le msg prédéfinie et la data qu'on envoie c'est le contenu qu'on 
    // envoie dans le body quoi
    res.status(200).json({

        message : "voici notre tableau avec de nouvelles données",
        data : data
        }
        
    );
   
})


module.exports = router;