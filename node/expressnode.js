var express = require('express');
var app = express();
app.get("/",function(req, res){
    res.send("welcome to express with node.js");
})
app.post("/admin", function(req, res){
    res.send("welcome to admin page");
})
app.put("/admin/:id", function(req, res){
    const id = req.params.id;
    res.send("data updated with ID: " + id);
})
app.delete("/delete",function(req, res){
    res.send("data deleted successfully");
})
app.listen(3000);
console.log("server connected");
