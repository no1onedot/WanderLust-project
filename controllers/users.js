const User = require("../models/user");


module.exports.signUpRoute = async(req,res)=>{
    res.render("users/signup.ejs")
}
module.exports.signUpReq = async(req,res,next)=>{
   try{
     let {username,email,password}= req.body;
    const newUser = new User({email,username})
  const registereduser=  await User.register(newUser,password);
  console.log(registereduser);
  req.login(registereduser,(err)=>{
    if(err){
       next(err);
     
    }
    req.flash("success","Welcome to Wanderlust");
  res.redirect("/listings")
  })

   }catch(e){
    req.flash("error",e.message);
    res.redirect("/signup") 
   }
}
module.exports.loginRoute = (req,res)=>{
    res.render("users/login.ejs")
}
module.exports.loginReq = async(req,res)=>{
  req.flash("success","Welcome Back to WanderLust");
  let redirectUrl = res.locals.redirect || "/listings"
  res.redirect(redirectUrl)
}
module.exports.logout = (req,res,next)=>{
  req.logout((err)=>{
    if(err){
      next(err)
    }
      req.flash("success","you are logged out");
  res.redirect("/listings")
  })

}