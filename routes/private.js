import express from 'express'
import db from "../database/connection.js";

const router = express.Router()

router.get('/listar-usuario', async (req, res) =>{
    try {
        const user = await db.prepare(`SELECT id, nome, email FROM usuarios`).all()

        res.status(200).json(user)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Falha no server' })
    }
})

export default router