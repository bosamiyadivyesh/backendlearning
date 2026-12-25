import { ansyncHandler } from "../utils/asyncHandler.js";

export const register=ansyncHandler(async(req,res)=>{
    res.status(200).json({
        message:"ok"
    })

})

