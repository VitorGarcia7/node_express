import express from "express"

const app = express()
const port = 3333

// rotas: GET, POST, PUT, PATCH, DELETE
app.get("/", (request, response) => {
    response.send("<h1>Olá, mundo! Sou o backend.</h1>")
})

// portas: 3000, 3333, 5555, 8080
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}!`)
})