require("dotenv").config();

const app = require("./src/app");

app.listen(process.env.PORT,()=>{

 console.log(
  `Server Running ${process.env.PORT}`
 );

});