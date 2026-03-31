const mongoose =require("mongoose");

const connectdb = async () => {
    try{
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log("database Connected:");
        
    }
    catch(error){
        console.log(error);
        

    }
}
module.exports =connectdb;