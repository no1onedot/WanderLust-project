const express = require("express");
const router = express.Router();


const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirectedUrl}= require("../middlewar.js")
const userConstroller = require("../controllers/users.js")
 // signup route
router.get("/signup",userConstroller.signUpRoute)

//signup req
router.post("/signup",saveRedirectedUrl,wrapAsync(userConstroller.signUpReq))
//login route
router.get("/login",userConstroller.loginRoute)

//login req
router.post("/login",saveRedirectedUrl,passport.authenticate("local",{
    failureRedirect : '/login', 
    failureFlash : true
     }
     ),userConstroller.loginReq)

router.get("/logout",userConstroller.logout)

module.exports = router;