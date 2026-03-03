import express from "express";
import bodyParser from "body-parser";
import fs from "fs";

const app = express();
const port = 3000;

const fabricsData = JSON.parse(fs.readFileSync("./public/fabrics.json","utf-8"));

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended:true }));


app.get("/",(req,res)=>{
  res.render("index.ejs");
});

app.post("/fabrics",(req,res)=>{
  const choice = req.body.choice;
  const selectedFabric = fabricsData.find(f => f.id === choice);
  
  res.render("index.ejs", { fabrics: selectedFabric });
});

app.listen(port,()=>
{
  console.log(`Server runing on port:${port}`);
});
