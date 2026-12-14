const jwt = require("jsonwebtoken");

async function identifire(req, res, next) {
  const token = req.cookies.token; // token ke andar dta kis user ka a rha hai pata chal jata hai 
  if (!token){
    return res.status(401).json({
      meassage: " token not provided unauthried access",
    });
  }
  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SCREATE); // register kaa data ayega
  } catch {                                               // token koi bhi ser bana leta hai to mact na hone pr err de sake 
                                                            // is liye try catch ka use kiya hai
    return res.status(401).json({            
      meassage: " user not authorized",
    });
  }
  req.user = decoded,
  next();
}
module.exports = identifire;
