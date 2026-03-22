import express from "express"
import taskRoutes from "./routes/taskRoutes"

const app = express()

app.use(express.json())

app.use(taskRoutes)

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000 🚀")
})