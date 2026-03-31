const Blogcreate = require("../Models/blogcreateModel");

const postcblogcreate = async (req, res) => {
  try {
    console.log(req.body);


    const { title, content ,date} = req.body;

    const blog = await Blogcreate.create({user:req.id, title, content,date });

    res.status(201).json({ message: "Blog added", blog });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blogcreate.find();
    res.json(blogs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error" });
  }
};


const getblogshow = async (req, res) => {
  try {
    console.log(req.id,"req.id}");
    
    const blog = await Blogcreate.find({user:req.id});
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
    console.log(blog);
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

const deleteblog= async (req,res)=>{
    const blog = await Blogcreate.findByIdAndDelete(req.params.id);
    
    res.json({message:"User Deleted" });

};

module.exports = { postcblogcreate ,getblogshow,getAllBlogs,deleteblog};
