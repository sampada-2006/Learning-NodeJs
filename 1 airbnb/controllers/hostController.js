const Home=require('../models/home');
const fs= require("fs");

exports.getAddHome=(req,res,next)=>{
res.render('host/edit-home',{pageTitle:"Register your home",currentPage:"addHome", editing:false,isLoggedIn:req.isLoggedIn,user:req.session.user});
};

exports.getEditHome=(req,res,next)=>{
  const homeId= req.params.homeId;
  const editing= req.query.editing === 'true';
  Home.findById(homeId).then((home) => {
    if(!home){
      console.log("home not found for editing");
      return res.redirect("/host/host-home-list")
    }
     console.log(homeId, editing, home);
res.render('host/edit-home',{home:home, pageTitle:"Edit your home",currentPage:"host-homes",
  editing :editing,isLoggedIn:req.isLoggedIn,user:req.session.user
});
  })
  
};

exports.postEditHome=(req,res,next) =>{
  const {id , houseName,pricePerNight,location,rating,description}=req.body;
  Home.findById(id).then((home)=>{
    home.houseName=houseName;
    home.pricePerNight=pricePerNight;
    home.location=location;
    home.rating=rating;
    home.description=description;
    if(req.file){
      fs.unlink(home.image,(err)=>{
        if(err){
          console.log("Error while deleting file : ",err);
        }
      });
      home.image=req.file.path;
    }
    home.save().then((result)=>{
      console.log("Home updated",result);
    }).catch(err=>{
      console.log("Error while updating ",err);
    })
    res.redirect("/host/host-home-list");
  }).catch(err=>{
    console.log("Error while finding home",err);
  });
};

exports.getHostHomes=(req,res,next)=>{
  Home.find().then((registerdHomes)=>{res.render('host/host-home-list',{registerdHomes:registerdHomes,pageTitle:"Host Home List",currentPage:'host-homes',isLoggedIn: req.isLoggedIn,user:req.session.user})
});
  
};


exports.postAddHome=(req,res,next)=>{
  const {houseName,pricePerNight,location,rating, description}=req.body;
  console.log(houseName,pricePerNight,location,rating, description);
  console.log(req.file);
  
  if(!req.file){
     return res.status(422).send("No image provided");
  }
  const image=req.file.path;
  const home=new Home({houseName,pricePerNight,location,rating,image,description});
  home.save().then(()=>{
    console.log("Home saved successfully");
  });

Home.find().then((registerdHomes)=>{res.render('host/host-home-list',{registerdHomes:registerdHomes,pageTitle:"Host Home List",currentPage:'host-homes',isLoggedIn: req.isLoggedIn,user:req.session.user})
});
};

exports.postDeleteHome=(req,res,next)=>{
  const homeId=req.params.homeId;
  console.log('came to delete ', homeId);
  Home.findByIdAndDelete(homeId).then(()=>{
    res.redirect("/host/host-home-list");
  }).catch(error=>{
    console.log("Error while deleting", error);
  })

};