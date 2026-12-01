const Favourite = require('../models/favourites');
const Home=require('../models/home');

exports.getIndex=(req,res,next)=>{
  console.log("Session value:",req.session);
  Home.find().then((registerdHomes) => {
    res.render("store/index",{
      registerdHomes:registerdHomes,
      pageTitle:"airbnb Home",
      currentPage: "index",isLoggedIn:req.isLoggedIn
    })
  });
  
};
exports.getHomes=(req,res,next)=>{
  Home.find().then((registerdHomes)=>res.render('store/home-list',{registerdHomes:registerdHomes,pageTitle:"Home List",currentPage:'home',isLoggedIn:req.isLoggedIn})
);
  
};

exports.getBookings=(req,res,next)=>{
  res.render('store/bookings',{pageTitle:"My Bookings",currentPage:'bookings',isLoggedIn:req.isLoggedIn})
  
};

exports.getFavouriteList=(req,res,next)=>{
  Favourite.find().populate('houseId').
  then((favourites) =>{
      Home.find().then((registerdHomes)=>{
        const favouriteHomes=favourites.map(fav=> fav.houseId);
        console.log(favourites,registerdHomes);
        
        res.render('store/favourite-list',{favouriteHomes:favouriteHomes,pageTitle:"Favourites",currentPage:'favourites',isLoggedIn:req.isLoggedIn})
      }
);
  })
  
};

exports.postAddToFavouriteList=(req,res,next)=>{
  const homeId=req.body.id;
  Favourite.findOne({houseId: homeId}).then((fav)=>{
    if(fav){
      console.log("Already Marked as favourite ",fav);
    }else{
      const fav= new Favourite({houseId: homeId});
      fav.save().then((result)=>{
        console.log("Home marked favourite successfully ", result);
      })
    }
    
    res.redirect("/favourites");
  }).catch(err=>{
    console.log("Error while marking favourite: ",err);
  });
};

exports.postRemoveFromFavourite=(req,res,next)=>{
    const homeId= req.params.homeId;
    Favourite.findOneAndDelete({houseId:homeId}).then(result =>{
      console.log("Fav remove: ",result);
    }).catch(err=>{
      console.log("Error ocurred while removing from fav ", err);
    }).finally(()=>{
      res.redirect("/favourites");
    })
};        
  
exports.getHomesDetails=(req,res,next) => {
  const homeId=req.params.homeId;
  Home.findById(homeId).then(
    (home)=>{
    if(!home) {
      console.log("Home not found");
      res.redirect("/homes");
    }else{
       res.render('store/home-detail',{home:home,pageTitle:"Home Detail",currentPage:'home-details',isLoggedIn:req.isLoggedIn});
    }
  });

};


