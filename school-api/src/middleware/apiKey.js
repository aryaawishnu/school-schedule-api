module.exports = (req,res,next)=>{

 const apiKey = req.headers["x-api-key"];

 if(apiKey !== process.env.API_KEY){

   return res.status(401).json({
     error:"Unauthorized"
   });

 }

 next();

}

const multer =
require("multer");

const upload =
multer({
 dest:"uploads/"
});

module.exports = upload;