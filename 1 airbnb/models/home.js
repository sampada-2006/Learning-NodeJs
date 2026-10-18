const db=require("../utils/databaseUtil");

module.exports=class Home{
    constructor(houseName,pricePerNight,location,rating,imageurl, description, id){
      this.houseName=houseName;
      this.pricePerNight=pricePerNight;
      this.location=location;
      this.rating=rating;
      this.imageurl=imageurl;
      this.description=description;
      this.id=id;
    }

    save() {
      if(this.id){ //edit
          return db.execute("UPDATE homes SET houseName=?,pricePerNight=?,location=?,rating=?,imageurl=?, description=? WHERE id=?",[this.houseName,this.pricePerNight,this.location,this.rating,this.imageurl,this.description,this.id]);
      }else{ //insert
         return db.execute("INSERT INTO homes(houseName,pricePerNight,location,rating,imageurl, description) VALUES (?,?,?,?,?,?)",[this.houseName,this.pricePerNight,this.location,this.rating,this.imageurl,this.description]);
      }
      
    }

    static fetchAll() {
      
      return db.execute('SELECT * FROM homes');
    }

    static findById(homeId){
       return db.execute("SELECT * FROM homes WHERE id=?",[homeId]);
    }

    static deleteById(homeId){
       return db.execute("DELETE FROM homes WHERE id=?",[homeId]);
    }
}
