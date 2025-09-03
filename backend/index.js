// import express from "express";
// import dotenv from "dotenv";
// import dbConnect from "./DB/dbConnect.js";
// import authRoutes from "./Routes/authRouts.js"

// const app = express();
// app.use(express.json());


// dotenv.config();

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => {
//     console.log("Server Running on 4000!!!");
//     dbConnect();
// })

// // initial route
// app.use('/api/auth', authRoutes);

// app.get('/', (req, res) => {
//     res.send("server is working")
// })



import dotenv from "dotenv";
dotenv.config();  // ✅ Load .env first

import express from "express";
import dbConnect from "./DB/dbConnect.js";
import authRoutes from "./Routes/authRouts.js";
import messageRoutes from "./Routes/messageRouts.js";
import userRoutes from "./Routes/userRouts.js"
import cookieParser from "cookie-parser";
import path from "path";
import {app , server} from './Socket/socket.js'


const __dirname = path.resolve();


// const app = express();
app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log("<-----Server Running on----->", PORT);
    dbConnect();
});

// initial route
app.use('/api/auth', authRoutes);
app.use('/api/message', messageRoutes);
app.use('/api/user', userRoutes);



// checking server working or not
app.get('/', (req, res) => {
    res.send("server is working")
});
