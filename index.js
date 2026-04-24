const express = require("express")
const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")
const session = require("express-session")
// const cookieparser = require("cookie-parser")
// const MongoStore = require("connect-mongo").default
// const session = require("express-session")
require("dotenv").config()
const app = express()
// app.use(cookieparser())
app.set("view engine","ejs")
app.use(express.json())
connectDB()
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true
}));



app.use("/",userRoutes)

app.listen(process.env.localhost,()=>console.log("server running on port ",process.env.localhost))