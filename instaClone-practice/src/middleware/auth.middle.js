const jwt = require("jsonwebtoken")

async function identifire( req ,res, next){

  const token = req.cookies.token;   // kis user ka data aa rha hai pata chl sake is liye token hm nikalte hai 
    if (!token) {
      return res.status(401).json({
        meassage: " token not provided unauthried access",
      });
    }
    let decoded = null;
    try {
      decoded = jwt.verify(token, process.env.JWT_SCREATE); // register kaa data ayega 
                                                             // token koi bhi server easily bna skta hai to token apama ho hai ki nhi check krne ke liye try catch ka use kiya hai
    } catch {
      return res.status(401).json({
        meassage: " user not authorized",
      });

}

req.user= decoded
next()
}
module.exports = identifire