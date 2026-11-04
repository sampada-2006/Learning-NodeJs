//core module
const path=require('path');

//external module
const express=require('express');

//local module
const authRouter=require('./routes/authRouter');
const storeRouter=require('./routes/storeRouter'); 
const hostRouter=require("./routes/hostRouter");
const rootDir=require("./utils/pathUtil");
const errorsController=require('./controllers/errors');
const { default: mongoose } = require('mongoose');
const { hostname } = require('os');

const app=express();
app.set('view engine','ejs');
app.set('views', 'views');

app.use(express.urlencoded());
app.use((req,res,next)=>{
  console.log("Cookie checke miidleware",req.get('Cookie'));
  req.isLoggedIn= req.get('Cookie')?req.get('Cookie').split('=')[1]==='true' : false;
  next();
})
app.use(storeRouter); //will handel only user query
app.use("/host",(req,res,next)=>{
  if(!req.isLoggedIn){
    res.redirect("/login");
  }
  next();
});//will handel only host/admin query
app.use("/host",hostRouter);
app.use(authRouter);
app.use(express.static(path.join(rootDir,'public')));
app.use(errorsController.pageNotFound);

const DB_PATH="mongodb+srv://sampadajadhav2006_db_user:K4w9i7f3z1ysm55R@completecoding.54enctu.mongodb.net/airbnb";
mongoose.connect(DB_PATH).then(()=>{
  console.log("Connected to Mongo");
  app.listen(3000,()=>{
  console.log(`Server started at listening http://localhost:3000`);
})
}).catch(err => {
  console.log("Error while connecting to Mongo : ", err);
})