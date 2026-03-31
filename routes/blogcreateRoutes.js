const express = require("express");
const protect = require("../middelwarw/authmiddleware");
const { postcblogcreate ,getblogshow,getAllBlogs,deleteblog} = require("../Controller/blogcreateController");

const router = express.Router();

router.post("/",protect, postcblogcreate);
// router.get("/",getblogshow) 
router.get("/", getAllBlogs);    
router.get("/by-user",protect, getblogshow);  
router.delete("/:id",deleteblog)

module.exports = router;