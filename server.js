const express = require("express")
const bodyparser = require("body-parser");
const qrcode = require("qrcode")

const app = express()


// middleware
app.use(bodyparser.urlencoded({extended:true}));
app.use(bodyparser.json())




// engine setting
app.set("view engine","ejs")


app.get("/",(req,res)=>{
    res.render("index", {qr:null})
})


// post & Render
app.post("/data",(req,res)=>{

    const textdata = req.body.qrcode


    qrcode.toDataURL(textdata,(err,data)=>{

        if (err) {
            console.log("Error Occured");   
        } 

        else {
            res.render("index", {qr:data})  
        }
    })
})








// content checking
app.listen(2025,()=>{

    console.log("port connected");
    
})


