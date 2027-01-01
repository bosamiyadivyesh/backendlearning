import { ansyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import jwt from "jsonwebtoken"

const genrateAccessAndRefreshTokens=async (userId)=>{
      const user=await User.findById(userId)
      if(!user){
        throw new ApiError(404,"User not found")
      }

      const accessToken=user.genrateAccessToken()
      const refreshToken=user.genrateRefershToken()

      user.refreshToken=refreshToken
      await user.save({validateBeforeSave:false})

      return {accessToken,refreshToken}

}
export const register=ansyncHandler(async(req,res)=>{

   // console.log("BODY:",req.body)
   // console.log("FILES:",req.files)

   const {fullname,email,username,password}=req.body || {}

   if([fullname,email,username,password].some((f)=>!f?.trim())){
    throw new ApiError(400,"All fields are required")
   }

   const existedUser=await User.findOne({
    $or:[{email:email.toLowerCase()},{username:username.toLowerCase()}]
   })

   if(existedUser){
    throw new ApiError(409,"User already exists")
   }

   const avatarLocalPath=req.files?.avatar?.[0]?.path
   const coverImageLocalPath=req.files?.coverImage?.[0]?.path

   if(!avatarLocalPath){
    throw new ApiError(400,"Avatar is required")
   }

   const avatar=await uploadOnCloudinary(avatarLocalPath)
   const coverImage=await uploadOnCloudinary(coverImageLocalPath)

   if(!avatar){
    throw new ApiError(500,"Avatar is not uploaded")
   }

   const user=await User.create({
    fullname,
    email,
    username:username.toLowerCase(),
    password,
    avatar:avatar.url,
    coverImage:coverImage?.url || ""
   })

   const createdUser=await User.findById(user._id).select("-password -refreshToken")

   if(!createdUser){
    throw new ApiError(500,"User is not created")
   }

   return res.status(201).json(
    new ApiResponse(201,createdUser,"User is created successfully")
   )
})

export const login=ansyncHandler(async(req,res)=>{  

    const {username,email,password}=req.body || {}

      if(!(username || email)){
         throw new ApiError(400,"Username or email is required")
      }

      console.log({username,email,password})
     
         const user=await User.findOne({
         $or:[
               {username},
               {email}
         ]})

        if(!user){
            throw new ApiError(404,"User not found")
        }

        console.log(user)


        const validpassword=await user.isPasswordCorrect(password)
        //console.log(validpassword)
        
        if(!validpassword){
            throw new ApiError(401,"Invalid credentials")
        }

         const {accessToken,refreshToken}=await genrateAccessAndRefreshTokens(user._id)


        const logdinuser=await User.findById(user._id).select("-password -refreshToken")

        const options={
         httpOnly:true,
         secure:true

      }
        // user.refreshToken=refreshToken // its work 
      return res.status(200).cookie("AccessToken",accessToken,options).cookie("RefressToken",refreshToken,options).json(
         new ApiResponse(200,
            {
               user:logdinuser,accessToken,refreshToken
            },
            "USER LOGDIN SUCCES"
         )
      )

})


export const logout=ansyncHandler(async(req,res)=>{

 //  console.log("userhe bhai",req.user._id)
  const user= await User.findByIdAndUpdate(
      req.user?._id,
   {
      $unset:{refreshToken:1}
   },
   {
      new:true
   }

)
//console.log("after removing ",user)
   const options={
      httpOnly:true,
      secure:true
   }

   return res.clearCookie("AccessToken",options).clearCookie("RefressToken",options).json(
      new ApiResponse(200,{},"USER LOGGED OUT ")
   )
})

export const refreshAccessToken=ansyncHandler(async(req,res)=>{
   const incomingRefreshToken=req.cookie.refreshToken

   if(!incomingRefreshToken){
      throw new ApiError(401,"anuthorizedrequest")
   }

   const decodedToken=jwt.verify(incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET)

   const user=await User.findById(decodedToken?._id)

   if(!user){
      throw new ApiError(401,"invalid refresh token")
   }

   if(incomingRefreshToken !== user.refreshToken){
      throw new ApiError(401,"Referesh token is expired or used")
   }

   const options={
      httpOnly:true,
      secure:true
   }

   const {accessToken,newrefreshToken}=await genrateAccessAndRefreshTokens(user_id)

   return res
   .status(200)
   .cookie("accessToken",accessToken,options)
   .cookie("refreshToken",newrefreshToken,options)
   .json(new ApiResponse(
      200,
      {accessToken,refreshToken:newrefreshToken}
   ))

})



