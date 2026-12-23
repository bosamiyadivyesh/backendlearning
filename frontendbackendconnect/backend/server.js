//const express=require("express");
import express from "express";
import cors from "cors";
const app=express();
app.use(cors());
app.get("/",(req,res)=>{
    res.send("Divyesh");
})

app.get("/api/jokes",(req,res)=>{
    const jokes=[
        {id:1, joke:"Why don't scientists trust atoms? Because they make up everything!"},
        {id:2, joke:"Why did the scarecrow win an award? Because he was outstanding in his field!"},
        {id:3, joke:"Why did the bicycle fall over? Because it was two-tired!"},
        {id:4, joke:"Why did the tomato turn red? Because it saw the salad dressing!"},
        {id:5, joke:"Why did the math book look sad? Because it had too many problems."}
    ];
    res.json(jokes);
})

const port=3000;
app.listen(port,()=>{
    console.log("server at running at http://localhost:3000/");
})
