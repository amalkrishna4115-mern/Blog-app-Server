const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    console.log(token,"===token");
    
    if (!token) {
      return res.status(401).json({ message: "No Token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded,"===decoded");
    
    req.id = decoded.id;

    next();
  } catch (error) {
    console.log("error",error);
    
    res.status(401).json({ message: "Not Authorized" });
  }
};

module.exports = protect;