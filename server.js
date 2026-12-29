//- express is a Node.js framework.//It helps us create a backend server.
const express = require("express");
//CORS stands for Cross-Origin Resource Sharing.
//It allows your frontend and backend to communicate when they run on different origins (for example, different ports).
//Example:
//- React frontend: http://localhost:5173
// Node.js backend: http://localhost:5000
const cors = require("cors"); 
require("dotenv").config();


const app = express();
// middware => Middleware is a function that runs between receiving a request and sending a response.
app.use(cors());
app.use(express.json());

// test route
app.get("/" ,(req,res)=>{
    res.send("Professional Email Tone Rewrittier API is running !!");
});

// start server
const PORT = process.env.PORT || 5000;

app.listen(PORT ,() =>{
    console.log(`Server is running on port no : ${PORT}`);
    
});