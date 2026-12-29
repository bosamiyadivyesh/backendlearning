import dotenv from "dotenv";
import {v2 as cloudinary} from "cloudinary";
import fs from "fs";
import {ApiError} from "./ApiError.js";

dotenv.config({
    path:"./.env"
});
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary=async (localFilePath) => {
    try{
        if(!localFilePath) return null;

        // upload file on cloudinary
        const response=await cloudinary.uploader.upload(localFilePath,{resource_type:"auto"});
        console.log("File is uploaded on cloudinary",response.url)
        fs.unlinkSync(localFilePath); // delete temp file after upload
        return response;
    }
    catch(error){
        console.log("Cloudinary upload error:",error.message)
        throw new ApiError(500,"Failed to upload file on Cloudinary")
    }
    finally{
        // success ho ya fail, temp file hata do
        if(localFilePath && fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    }
}

export {uploadOnCloudinary}