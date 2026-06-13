const mongoose=require("mongoose")
const concertSchema=new mongoose.Schema({
 concertName:{type:String,required:true,unique:true},
 DateandTime:{type:String,required:true},
 Venue      :{type:String,required:true},
 Ticket_Price:{type:Number,required:true},
 Available_Tickets:{type:String,required:true}

})
const Concert=mongoose.model("Concert",concertSchema)
module.exports=Concert;