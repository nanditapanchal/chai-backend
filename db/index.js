import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () =>{  // async () => DB is in another continent
    try{
      const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`); // wait until connection is established
      console.log(`MONGODB Connected ✅ !! DB HOST: ${connectionInstance.connection.host}`);
    }catch(error){
        console.log("MONGODB Connection Error", error);
        process.exit(1); // exit the process with failure
    }

}

export default connectDB;