const mongoose = require("mongoose");
const Favourites=require("./favourites");
const homeSchema= mongoose.Schema({
    houseName:{type: String, required: true},
    pricePerNight:{type: String, required: true},
    location:{type: String, required: true},
    rating:{type: String, required: true},
    imageurl:{type: String},
    description:{type: String}
})

homeSchema.pre('findOneAndDelete', async function(next){
  const homeId=this.getQuery()._id;
  await Favourites.deleteMany({houseId:homeId});
  
});

module.exports=mongoose.model('Home',homeSchema);



