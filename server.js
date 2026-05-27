const express = require("express");
const twilio = require("twilio");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const client = twilio(
process.env.ACCOUNT_SID,
process.env.AUTH_TOKEN
);

app.post("/send", async(req,res)=>{

const {number,message}=req.body;

try{

await client.messages.create({
body:message,
from:process.env.TWILIO_NUMBER,
to:number
});

res.json({
msg:"SMS Sent Successfully"
});

}catch(err){

res.json({
msg:"Failed To Send SMS"
});

}

});

app.listen(3000,()=>{
console.log("Server Running");
});