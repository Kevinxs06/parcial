const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const app = express()
app.use(cors())
app.use(express.json)

const db = mysql.createConnection({
    host: 'localhost',
    user: 'Kevin',
    password: '',
    database: 'Componentessz'
})

db.connect(err => {
    if (err) console.error(err)
        else console.log('Conectado a MySQL')
})

app.get('/api/productos', (req,res) => {
    db.quert('SELECT * FROM productos', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results)
    })
})
app.listen(3000, () => console.log('Conectado al puerto 3000'))