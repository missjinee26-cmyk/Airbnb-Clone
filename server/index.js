require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const connectWithDB = require('./config/db');
const cloudinary = require("cloudinary").v2;
const cookieSession = require("cookie-session")
const cookieParser = require("cookie-parser")
// connect with the database
connectWithDB();

//cloudinary configurations
cloudinary.config({
    cloud_name:'miz8dqqt',
    api_key:'426119529456516',
    api_secret: 'PAu5w68SCPRz5lVixovcWen_7As',
})

const app = express();
app.use(
    cookieParser());

app.use(
     cookieSession({
        name: "session",
        maxAge :process.env.COOKIE_TIME * 24 * 60 *60 * 1000,
        keys: [process.env.SESSION_SECRET],
        secure : process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        httpOnly:true
     })
    );
     app.use(express.json());
     app.use(
        cors({
         origin : process.env.CLIENT_URL,
         credentials:true,
        })
     );
     app.use("/",require("./routes"));

     // Serve built client in production
     if (process.env.NODE_ENV === "production") {
         app.use(express.static(path.join(__dirname, "../client/dist")));
         app.get("/*", (req, res) => {
             res.sendFile(path.join(__dirname, "../client/dist/index.html"));
         });
     }

     app.listen(process.env.PORT || 8000, (err)=>{
        if (err) {
            console.log("Error is there while connecting the server:",err);
        }
        console.log(`server is running onto the port no. ${process.env.PORT}`);
     });

     module.exports = app;