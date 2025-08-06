import express from 'express'

const roteamento = express.Router()

// cadatro de usuario

roteamento.post('/cadastrar', (req, res) => {
    const user = req.body

    res.status(201).json(user)
})

export default roteamento