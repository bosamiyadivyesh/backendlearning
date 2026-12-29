import { ansyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"

export const register=ansyncHandler(async(req,res)=>{

   console.log("BODY:",req.body)
   console.log("FILES:",req.files)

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