//core module
const path=require('path');

//external module
const express=require('express');
const session=require('express-session');
const MongoDBStore=require('connect-mongodb-session')(session);
const multer=require('multer');
const DB_PATH="mongodb+srv://sampadajadhav2006_db_user:K4w9i7f3z1ysm55R@completecoding.54enctu.mongodb.net/airbnb";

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

const store=new MongoDBStore({
  uri:DB_PATH,
  collection: 'sessions'
});

store.on("error", (error) => {
  console.log("SESSION STORE ERROR:", error);
});

const randomString=(length) => {
  const characters ='abcdefghijklmnopqrstuvwxyz';
  let result='';
  for (let i=0; i<length; i++){
    result+=characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,'uploads/');
  },
  filename: (req,file,cb) => {
    cb(null, randomString(10)+'-'+file.originalname);
  }
});

const fileFilter=(req,file,cb) => {
      if(file.mimetype === 'image/png' || file.mimetype === 'image/jpg' ||file.mimetype === 'image/jpeg' ){
        cb(null, true);
      } else{
        cb(null, false);
      }
}

const multerOptions = {
  storage, fileFilter
}

app.use(express.urlencoded());
app.use(multer(multerOptions).single('image'));
app.use(express.static(path.join(rootDir,'public')));
app.use("/uploads",express.static(path.join(rootDir,'uploads')));
app.use("/host/uploads",express.static(path.join(rootDir,'uploads')));
app.use("/home/uploads",express.static(path.join(rootDir,'uploads')));

app.use(session({
  secret:"Sampada Jadhav",
  resave:false,
  saveUninitialized:true,
  store:store
}));

app.use((req, res, next) => {
  console.log("Session ID:", req.sessionID);
  console.log("Session login status:", req.session.isLoggedIn);
  req.isLoggedIn =!!req.session.isLoggedIn;

  // Make login status available in all EJS files
  res.locals.isLoggedIn = req.isLoggedIn;

  next();
});

app.use(storeRouter); //will handel only user query
app.use("/host",(req,res,next)=>{
  if(!req.isLoggedIn){
   return res.redirect("/login");
  }
  next();
});//will handel only host/admin query
app.use("/host",hostRouter);
app.use(authRouter);
app.use(errorsController.pageNotFound);


mongoose.connect(DB_PATH).then(()=>{
  console.log("Connected to Mongo");
  app.listen(3000,()=>{
  console.log(`Server started at listening http://localhost:3000`);
})
}).catch(err => {
  console.log("Error while connecting to Mongo : ", err);
})
