const express = require("express")



const app = express()

app.use

const notes =[];

// post 
app.post("/.notes",function(req,res){
    const note = req.body.note
    
    notes.push(note);
    res.json({
        massage:done
    })


})

// get 

app.get("/.notes",function(req,res){
    res.json({
        notes
    })

})

app.get(".notes",function(req,res){
    res.sendFile("/home/hridoy/project/project1/index.html")
})

app.listen(3000)
