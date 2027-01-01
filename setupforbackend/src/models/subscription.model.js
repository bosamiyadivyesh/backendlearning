import { Schema } from "mongoose";
import mongoose from "mongoose";

const subscriptionSchema=new Schema({
    subscriber:{
        type:Schema.Types.ObjectId, //users subscribing chanels 
        ref:"User"
    },
    channel:{
        type:Schema.Types.ObjectId, //chanenels it show its subscriber
        ref:"User"
    }
},{timestamps:true})