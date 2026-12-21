const jwt = require("jsonwebtoken");

async function identifire(req, res, next) {
   const token = req.cookies.token
 if(!token){
  return res.status(404).json({
    meassage:" toekn not provided unauthorized access"
  })
 }
let decoded = null
try{
  decoded = jwt.verify(token, process.env.JWT_SCREATE)
}
 catch(err){
  res.status(401).json({
    meassage:"invalid token "
  })
 }
 req.user=decoded
  next();
}
module.exports = identifire;
