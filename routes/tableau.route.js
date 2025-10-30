// j'importe mon projet express
const express = require('express');
const router = express.Router();


// route get qui montre si des utilisateurs
router.get('/tableau', (req, res) => {
   
    res.status(200).json({
        message : "voici notre tableau",
        data: [
            {   
                name: "Ahmed",
                lastname: "oklm",
                age: 44
            },
            {
                name: "Marine",
                lastname: "peynichou",
                age: 30
            },
            {
                name: "Atif-Mickaël",
                lastname: "zourgani",
                age: 23
            },
            {
                name: "William",
                lastname: "peynichou",
                age: 26
            },
            {
                name: "Yusuf",
                lastname: "Buyukaydin",
                age: 22
            },
            {
                name: "Mikalaï",
                lastname: "Ruski",
                age: 31
            },
            {
                name: "Mickaël",
                lastname: "ROZE",
                age: 33
            },
            {
                name: "FUCK YOU",
                lastname: "SHUT THE FUCK UP",
                age: 22
            }
        ]
    });
})

module.exports = router;