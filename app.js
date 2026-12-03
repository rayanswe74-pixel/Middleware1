const express=require('express');
const app=express();
const path=require('path');
const fs=require('fs');


const htmlpath = path.join(__dirname, '..','..', 'Files','Tak6', 'index.html');
const readhtml=fs.readFileSync(htmlpath,'utf-8');



const jsonpath=path.join(__dirname,'..','..','Basic','Task5','about.html')
const readjson=fs.readFileSync(jsonpath,'utf-8');




app.use((req,res,next)=>{//use-יש בו כל סוגי הבקשות
    console.log("Hello1");
    next();
});



app.use((req,res,next)=>{
    console.log("Hello2");
    next();
});



app.get('/users',(req,res)=>{
    res.send(readhtml)
})



app.use((req,res)=>{
res.send(readjson);
})

app.listen(3000);

