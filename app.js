import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser"; // to parse cookies
const app = express();
app.use(cors({
    origin: process.env.CORS_ORIGIN, // "*" allows all origins
    credentials: true, // allow cookies to be sent
}));

app.use(express.json({ // when data comes in json
    limit: "10mb"
}));

app.use(express.urlencoded({ // when data comes from urls
    extended: true, // to parse nested objects
}));

app.use(express.static("public")); // to serve static files from public folder

app.use(cookieParser()); // to parse cookies from requests


// routes import
import userRouter from "./routes/user.routes.js"; 

app.get("/health", (req, res) => {
    res.json({message: "Welcome to the API"});
});
//routes declaration

app.use("/api/v1/users", userRouter) // /user => prefix for user routes

// http://localhost:5000/api/v1/users/register
// http://localhost:5000/api/v1/users/login

export {app};