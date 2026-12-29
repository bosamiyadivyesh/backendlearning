import mongoose,{Schema} from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import dotenv from "dotenv"

const userschema=new Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    fullname:{
        
        type:String,
        required:true,
        trim:true,
        index:true
    },
    avatar:{
        type:String,
        required:true
    },
    coverImage:{
        type:String
    },
    watchHistory:[
        {
            type:Schema.Types.ObjectId,
            ref:"Video"
        }
    ],
    password:{
        type:String,
        required:[true, 'Password is required bhai from model']

    },
    refreshToken:{
        type:String
    }

},{timestamps:true})

userschema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userschema.methods.isPasswordCorrect=async function (password) {
    //if(password){
        const ans= await bcrypt.compare(password,this.password)
        return ans
    //}
}

userschema.methods.genrateAccessToken=function (){
        return   jwt.sign(
                {
                    _id:this._id,
                    email:this.email,
                    username:this.username,
                    fullname:this.fullname
                },
                process.env.ACCESS_TOKEN_SECRET,
                {
                    expiresIn:process.env.ACCESS_TOKEN_EXPIRY
                    
                }
            )
}
userschema.methods.genrateRefershToken=function(){
     return  jwt.sign(
                {
                    _id:this._id,
                   
                },
                process.env.REFRESH_TOKEN_SECRET,
                {
                    expiresIn:process.env.REFRESH_TOKEN_EXPIRY
                    
                }
            )
}
export const User=mongoose.model("User",userschema)