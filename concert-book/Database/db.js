const mongoose =require("mongoose")

mongoose.connect("mongodb://localhost:27017/concertbook")
const db=mongoose.connection
console.log("Connecting to MongoDB...");
db.on("error",console.error.bind(console,"connection error:"))
db.once("open",function(){
    console.log("Connected to MongoDB");
})

module.exports=db;