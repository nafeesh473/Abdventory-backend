const mongoose = require("mongoose")


const ConnectMongodb = async()=>{
    try{

       await mongoose.connect(process.env.MONGO_URI)
       console.log("MongoDB is Connect")

    }catch(error){
        console.log("MongoDB Not connect")
    }
}

module.exports = ConnectMongodb