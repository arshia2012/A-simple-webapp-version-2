const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();

app.use(cookieParser());

app.use(bodyParser.urlencoded({extended:false}));

app.use(session({
    secret:"acdr-secret-key",
    resave:false,
    saveUninitialized:false
}));

app.use(express.static(__dirname));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

app.get("/admin",(req,res)=>{
    res.sendFile(path.join(__dirname,"admin","index.html"));
});

app.post("/admin/login",(req,res)=>{

    const {username,password}=req.body;

    if(username==="admin" && password==="password123"){

        req.session.user="admin";

        return res.redirect("/admin/dashboard");

    }

    return res.redirect("/admin?error=1");

});

app.get("/admin/dashboard",(req,res)=>{

    if(!req.session.user){

        return res.redirect("/admin");

    }

    res.sendFile(path.join(__dirname,"admin","dashboard.html"));

});

app.get("/admin/logout",(req,res)=>{

    req.session.destroy(()=>{

        res.redirect("/admin");

    });

});

app.listen(3000,()=>{

    console.log("ACDR running on port 3000");

});

app.get("/api/health",(req,res)=>{

    res.json({

        status:"ok",

        server:"ACDR Intranet",

        timestamp:new Date()

    });

});
