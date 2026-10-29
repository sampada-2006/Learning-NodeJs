const Favourite = require('../models/favourites');
const Home=require('../models/home');

exports.getIndex=(req,res,next)=>{
  Home.fetchAll().then((registerdHomes) => {
    res.render("store/index",{
      registerdHomes:registerdHomes,
      pageTitle:"airbnb Home",
      currentPage: "index",
    })
  });
  
};
exports.getHomes=(req,res,next)=>{
  Home.fetchAll().then((registerdHomes)=>res.render('store/home-list',{registerdHomes:registerdHomes,pageTitle:"Home List",currentPage:'home'})
);
  
};

exports.getBookings=(req,res,next)=>{
  res.render('store/bookings',{pageTitle:"My Bookings",currentPage:'bookings'})
  
};

exports.getFavouriteList=(req,res,next)=>{
  Favourite.getFavourites().then((favourites) =>{
      Home.fetchAll().then((registerdHomes)=>{
        favourites=favourites.map(fav=> fav.houseId);
        console.log(favourites,registerdHomes);
        const favouriteHomes= registerdHomes.filter(home=> favourites.includes(home._id.toString()));
        res.render('store/favourite-list',{favouriteHomes:favouriteHomes,pageTitle:"Favourites",currentPage:'favourites'})
      }
);
  })
  
};

exports.postAddToFavouriteList=(req,res,next)=>{
  const homeId=req.body.id;
  const fav= new Favourite(homeId);
  fav.save().then(result => {
    console.log('Fav added: ',result);
  }).catch(err => {
    console.log("Error while marking favourite",err);
  }).finally(()=>{
    res.redirect("/favourites");
  })
};

exports.postRemoveFromFavourite=(req,res,next)=>{
    const homeId= req.params.homeId;
    Favourite.deleteById(homeId).then(result =>{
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
       res.render('store/home-detail',{home:home,pageTitle:"Home Detail",currentPage:'home-details'});
    }
  });

};


