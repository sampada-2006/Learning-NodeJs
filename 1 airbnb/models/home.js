const { ObjectId } = require("mongodb");
const { getDB } = require("../utils/databaseUtil");


module.exports=class Home{
    constructor(houseName,pricePerNight,location,rating,imageurl, description, _id){
      this.houseName=houseName;
      this.pricePerNight=pricePerNight;
      this.location=location;
      this.rating=rating;
      this.imageurl=imageurl;
      this.description=description;
      if(_id){
          this._id=_id;
      }
      
    }

    save() {
      const db=getDB();
      if(this._id){ //update
        const updateFields ={
          houseName:this.houseName,pricePerNight:this.pricePerNight,
          location:this.location,rating:this.rating,imageurl:this.imageurl, description:this.description
        };
       return db.collection('homes').updateOne({_id: new ObjectId(String(this._id))},{$set:updateFields});
      }else{ //insert
        return db.collection('homes').insertOne(this);
      }
    }

    static fetchAll() {
      const db=getDB();
      return db.collection('homes').find().toArray();
    }

    static findById(homeId){
      console.log(homeId);
       const db=getDB();
       return db.collection('homes').find({_id: new ObjectId(String(homeId))}).next();
    }

    static deleteById(homeId){
       const db=getDB();
       return db.collection('homes').deleteOne({_id: new ObjectId(String(homeId))});
    }
}
