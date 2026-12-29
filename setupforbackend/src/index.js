import dotenv from "dotenv";
dotenv.config({
    path:"./.env"
});
import { connectdb } from "./db/index.js";
import app from "./app.js";


connectdb().then(
    ()=>{
        app.listen(process.env.PORT || 3000,()=>{
            console.log(`Server is running on port ${process.env.PORT}`);})
        } 
    ).catch((error)=>{
    console.log("Bhai server error aa gya hai",error);
})




//const app=express();

// (async()=>{
//     try{
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//         app.listen(process.env.PORT,()=>{
//             console.log(`Server is running on port ${process.env.PORT}`);
//         })
//     }
//     catch(error){
//         console.error("Error connecting to MongoDB:", error);
//     }
// })()