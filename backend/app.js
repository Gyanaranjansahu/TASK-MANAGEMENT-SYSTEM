import "dotenv/config"
import cors from "cors"
import express from "express"
import connectDb from "./database/mongodb.js"
import cookieParser from "cookie-parser"
import businessRouter from "./router/user.js"
import errorHandler from "./GlobalError.js"
import dns from "dns"

if (!process.env.VERCEL) {
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1"])
  } catch (error) {
    console.warn("Unable to override DNS servers:", error.message)
  }
}

const app = express()
const allowedOrigins = [
  "http://localhost:5173",
  ...(process.env.FRONTEND || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
]

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}))
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))

// Warm connection on startup without crashing module load if DB is temporarily unreachable.
connectDb().catch(() => {})

const ensureDbConnected = async (req, res, next) => {
  try {
    await connectDb()
    next()
  } catch (error) {
    next(error)
  }
}

app.get("/", (req, res) => {
  res.status(200).json({ message: "server in good condition" })
})
app.use("/user", ensureDbConnected, businessRouter)
app.use(errorHandler)
export default app