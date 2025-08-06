import express from 'express'
import publicRoutes from './routes/public.js'

const app = express()
app.use(express.json())

app.use('/', publicRoutes)


const PORT = 3030
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})


