var express = require("express");
var app = express();
app.get("/admin/:id", function(req, res) {
    let id = req.params.id;
    res.send("Admin ID: " + id);
})
app.listen(3000);
console.log("Server is running on port 3000");