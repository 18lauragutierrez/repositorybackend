require('dotenv').config()
const http = require('http')

function requestController(req, res){
    console.log('Bienvenidos al curso')
    res.end('Bienvenidos al curso desde la nube!') // Para que responda algo en la web
}

const server = http.createServer(requestController)

const PORT = process.env.PORT || 3000

server.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})