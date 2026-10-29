const mongo = require("mongodb");

const MongoClient=mongo.MongoClient;

const MONGO_URL="mongodb+srv://sampadajadhav2006_db_user:K4w9i7f3z1ysm55R@completecoding.54enctu.mongodb.net/";

let _db;

const mongoConnect  =(callback)=>{
MongoClient.connect(MONGO_URL).then(client =>{

   callback();
   _db=client.db("airbnb");
}).catch(err=>{
   console.log("Error while connecting to mogo",err);
});
}

const getDB=()=>{
   if(!_db){
      throw new Error('Mongo not Connected');
   }
   return _db;
}
exports.mongoConnect=mongoConnect;
exports.getDB=getDB;