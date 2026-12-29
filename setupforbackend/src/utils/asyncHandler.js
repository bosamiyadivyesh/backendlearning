import { response } from "express"

const ansyncHandler = (fn) =>  async (req,res,next)=>{

try{

     await fn(req,res,next)
}
catch(error){
    res.status(error.StatusCode || 500).json({
        success:false,
        message:error.message,
        errors:error.errors || []
    })
}

}

export {ansyncHandler}


// // 2 methos 
//   const ansyncHandler = (requestHandler) =>{
//   return (req,res,next)=>{
//   Promise.resolve(requestHandler(req,res,next)).catch((error)=>next(error))
  
//   }
//   }
 