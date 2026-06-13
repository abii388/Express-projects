const mongoose=require("mongoose")
const bookedConcert=mongoose.Schema({
      concertId:{type:String,require:true},
      concertName:{type:String,require:true},
      userId:{type:String,require:true},
      userName:{type:String,require:true},
      concertDate:{type:String,require:true},
    
      concertLocation:{type:String,require:true},
      concertPrice:{type:Number,require:true},
      numberPersons:{type:Number,require:true},
      totalPrice:{type:Number,require:true}
})
const BookedConcert=mongoose.model("bookedConcert",bookedConcert)
module.exports=BookedConcert