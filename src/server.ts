
import "dotenv/config";
import express from "express"
import connectDb from "./config/database.js";
import cookieParser from "cookie-parser";   
import authRoutes from "./modules/auth/auth.routes.js"
import cors from "cors"
connectDb()
const app = express()

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use('/api/auth', authRoutes)

const PORT  = process.env.PORT || 5174;

app.listen(PORT , ()=>{
    console.log(`server running on the port number ${PORT}`)
})
