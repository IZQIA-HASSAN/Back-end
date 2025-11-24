const {validationresult} = require('express-validator');
const User =  require('../models/user');
const generatetoken = require('../utils/generatetokens');

exports.signup = async (req ,res ,next) =>{
    try{
        const errors = validationresult(req);//validation result from express-validator
        if(!errors.isEmpty()){
            return res.status(422).json({errors:errors.array()});
        }
        const {name , email , password} = req.body;

        //checking existing user

        const existing = await User.findOne({email});
        if(existing){
            return res.status(409).json({message : "email already exists"})
        }

        const User = new user({name , email ,password});
        await User.save();

        // create token (avoid returning passwords)
        const token = generatetoken({id : User._id});

        res.status(201).json({
            message : 'user created',
            user : {id:User._id , name: User.name , email : User.email},
            token
        });
    }catch(err){
        next(err);
    }
}

exports.login = async(req , res , next)=>{
    try{
        const errors = validationresult(req);
        if(!errors.isEmpty()){
            return res.status(422).json({errors:errors.array()});
        }
        const {email , password} = req.body;

        //select password explicitly

        const User = await user.findOne({email}).select('+password');
        if(!User){
            return res.status(401).json({message :"invalid credentials"});;
        }
        const matched = await User.comparePassword(password);
        if(!matched){
            return res.status(401).json({message :"invalid credentials"});
        }

        const token = generatetoken({id : User._id});

        res.json({
            message : "Logged in",
            User :{id:User._id , name :User.name , email : User.email},
            token 
        });
    }catch(err){
        next(err);
    }
};

exports.profile = async(req ,res, next)=>{
    try{
        const user = await User.findById(req.user.id).select('-password');
        if(!user) return res.status(402).json({message : "user not found"});
        res.json({user})
    }catch(err){
        next(err);
    }
}