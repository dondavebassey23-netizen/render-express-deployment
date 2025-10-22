// const express = require("express");
// const app = express();
// const port = process.env.PORT || 5000;

// app.get("/", (req, res) => {
//     res.send("Welcome to my Render-Express-Deployment")
// })


// const PORT = 5000
// app.listen(PORT, () =>{
//     console.log(`Server is running at ${PORT}`);
    
// } );

const express = require("express");
const app = express();
const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Wlcome to Render-Express-Deployment")
})


const PORT = 5000;
app.listen(PORT, () =>{
    console.log(`Sever is running at ${PORT}`);
    
})
