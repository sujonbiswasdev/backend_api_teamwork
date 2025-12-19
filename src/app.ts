import express from 'express'
import initialDB from './config/database'
import cors from 'cors'
import { carRouter } from './modules/car.route'
const app = express()

// db connected
initialDB()
// middleware
app.use(express.json())
app.use(cors())

// cars data
app.use("/api/v1/cars",carRouter.router)

app.get('/', (req, res) => {
  res.send('Hello World!')
})
export default app