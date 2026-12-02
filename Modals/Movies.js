const {default:mongoose}=require("mongoose")
var MoviesSchema=new mongoose.Schema({
    MovieName:String,
    Date:String,
    TicketPrice:Number,
    CastCrew:String,
    Location:String
})
var movie = mongoose.model("movies",MoviesSchema);
module.exports = movie;