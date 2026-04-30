const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const Razorpay = require("razorpay");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET="secret";

const razorpay = new Razorpay({
 key_id:"YOUR_KEY",
 key_secret:"YOUR_SECRET"
});

app.post("/admin-login",(req,res)=>{
 if(req.body.username==="admin" && req.body.password==="1234"){
  const token = jwt.sign({role:"admin"},SECRET);
  res.json({token});
 } else res.status(401).send("Invalid");
});

function auth(req,res,next){
 try{
  jwt.verify(req.headers.authorization,SECRET);
  next();
 }catch{res.sendStatus(401);}
}

app.get("/admin-data",auth,(req,res)=>{
 res.json({users:10,revenue:5000});
});

app.listen(5000,()=>console.log("running"));
