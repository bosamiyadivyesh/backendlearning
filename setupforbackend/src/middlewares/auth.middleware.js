import { ansyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";

export const verifyJWT=ansyncHandler(async(req,res,next)=>{
    const Token=req.cookies?.AccessToken;
    
    if(!Token){
        new ApiError(401,"Unauthorized request")
    }

    const decodeToken=jwt.verify(Token,process.env.ACCESS_TOKEN_SECRET)
   

    if(!decodeToken){
        new ApiError(500,"System ERRRORRRR")
    }
    console.log("decoded :",decodeToken)

    const user=User.findById(decodeToken._id).select("-password  -refreshToken" )

    if(!user){
        new ApiError(401,"INVALID ACESS TOKEN")

    }

    req.user=user
    next()
})