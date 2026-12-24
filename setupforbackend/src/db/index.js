import mongoose from "mongoose";
import  {DB_NAME}  from "../constants.js";


export const connectdb = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`,
    );
    console.log(
      `\n mongodb connected successfully !! \n DB Host ${connectionInstance.connection.host} \n`);
    // console.log(connectionInstance);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit the process with an error code
  }
};

