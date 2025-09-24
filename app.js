const express = require('express');

const app = express()




app.get('/getData', (req, res)=>{
   res.json([
    {
    id : 1, 
    name : "Nisha", 
    designation : "software developer"
    },
    {
    id : 2, 
    name : "Dilip", 
    designation : "UI UX designar"
    },
    {
    id : 3, 
    name : "Seema", 
    designation : "Business Analyst"
    }
   ])
})


app.listen(8000,'0.0.0.0', ()=>{
    console.log("app is running on port 8000")
}) 