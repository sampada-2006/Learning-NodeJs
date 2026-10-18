const Favourite = require('../models/favourites');
const Home=require('../models/home');

exports.getIndex=(req,res,next)=>{
  Home.fetchAll().then(([registerdHomes]) => {
    res.render("store/index",{
      registerdHomes:registerdHomes,
      pageTitle:"airbnb Home",
      currentPage: "index",
    })
  });
  
};
exports.getHomes=(req,res,next)=>{
  Home.fetchAll().then(([registerdHomes])=>res.render('store/home-list',{registerdHomes:registerdHomes,pageTitle:"Home List",currentPage:'home'})
);
  
};

exports.getBookings=(req,res,next)=>{
  res.render('store/bookings',{pageTitle:"My Bookings",currentPage:'bookings'})
  
};

exports.getFavouriteList=(req,res,next)=>{
  Favourite.getFavourites(favourites =>{
      Home.fetchAll().then(([registerdHomes])=>{
        const favouriteHomes= registerdHomes.filter(home=> favourites.includes(home.id));
        res.render('store/favourite-list',{favouriteHomes:favouriteHomes,pageTitle:"Favourites",currentPage:'favourites'})
      }
);
  })
  
};

exports.postAddToFavouriteList=(req,res,next)=>{
  console.log("Came to add to Favourite",req.body);
  Favourite.addToFavourite(req.body.id, error=>{
    if(error){
      console.log("Error while marking favourite",error);
    }
    res.redirect("/favourites");
  })
};

exports.postRemoveFromFavourite=(req,res,next)=>{
    const homeId= req.params.homeId;
    Favourite.deleteById(homeId).then(()=>{
      res.redirect("/favourites");
    }).catch(error=>{
        console.log('Error while removing from favourite ',error);
      })
};
  
exports.getHomesDetails=(req,res,next) => {
  const homeId=req.params.homeId;
  Home.findById(homeId).then(
    ([homes])=>{
      const home=homes[0];
    if(!home) {
      console.log("Home not found");
      res.redirect("/homes");
    }else{
       res.render('store/home-detail',{home:home,pageTitle:"Home Detail",currentPage:'home-details'});
    }
  });

};


