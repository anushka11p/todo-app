const express = require('express')
const app = express()

app.get('/',function(req,res){
res.send("hello World todo app")

})
app.listen(3000)