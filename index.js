import dotenv from "dotenv";
import path from "path";

// LOAD ENV FIRST
dotenv.config({
    path: path.resolve(process.cwd(), ".env")
});

console.log("Environment Variables Loaded:", {
  MONGODB_URI: process.env.MONGODB_URI ? "MONGODB_URI OK" : "MONGODB_URI MISSING",
  PORT: process.env.PORT ? "PORT OK" : "PORT MISSING",
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME ? "CLOUDINARY_CLOUD_NAME OK" : "CLOUDINARY_CLOUD_NAME MISSING",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY ? "CLOUDINARY_API_KEY OK" : "CLOUDINARY_API_KEY MISSING",
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET ? "CLOUDINARY_API_SECRET OK" : "CLOUDINARY_API_SECRET MISSING"
});

import { app } from "./app.js";
import connectDB from "./db/index.js";

if (!process.env.MONGODB_URI) {
  throw new Error("Mongo URI not loaded from .env");
}

connectDB()
.then(()=>{
    app.listen(process.env.PORT , ()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    });
})
.catch((error)=>{
    console.log("Error connecting to MongoDB:", error);
});