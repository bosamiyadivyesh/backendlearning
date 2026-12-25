import {v2 as cloudinary} from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary=async (localFilePath) => {
    try{
        if(!localFilePath) return null;

        // upload file in cloudnary
        const respone=await cloudinary.uploader.upload(localFilePath,{resource_type:"auto"});
        console.log("File is uploded in cloudinary",respone.url)
    }
    catch(error){
        fs.unlink(localFilePath);
    }
}

export {uploadOnCloudinary} 