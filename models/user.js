const mongoose = require("mongoose")
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    name :{
        type :String,
        trim : true,
        required : [true , 'Name is required']
    },
    email :{
        type :String,
        required :[true ,'Email required'],
        unique  : true ,
        trim : true
    },
    password:{
        type : String,
        required : [true , 'password required'],
        minlength :6 ,
        select :false
    },
    createdAt :{
        type :Date,
        default : Date.now
    }

});
//pre save hook : hash password if modified
userSchema.pre('save' , async function(next){
    if(!this.isModified('password'))
        return  next();
    try{
        const saltRounds = 10
        this.password = await bcrypt.hash(this.password , saltRounds)
        next();

    }catch(err){
        next(err);
    }
});
//instant method to compare password
userSchema.methods.comparePassword = async function (candidatePassword){
    return bcrypt.compare(candidatePassword , this.password)
};

const User = mongoose.model("User" , userSchema)
module.exports = User;