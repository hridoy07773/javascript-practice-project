const express = require("express")



const app = express()

app.use(express.json())

app.post("/sum", function(req,res){
    const {a,b} = req.body;

    res.json({
        ans : a + b 

    })
})

app.post ("/mul",function(req,res){
    const {a,b} = req.body

    res.json({
        ans : a * b
    })
})

app.get("/",function (req,res){
    res.sendFile("/home/hridoy/project/project1/index1.html")
})


app.listen(3001)