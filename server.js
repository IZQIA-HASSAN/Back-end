require("dotenv").config();
const app = require("./app");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 5000

async function start(){
    try{
        await mongoose.connect(process.env.MONGO_URI ,{
            useNewUrlParser : true ,
            useUnifiedTopology :true ,
        });
        console.log("Mongodb connected");
        app.listen(PORT ,()=> console.log(`server running on port ${PORT}`));
    }catch(err){
        console.error("failed to connect");
        process.exit(1);
    }
}

start();