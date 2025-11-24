const jwt = require('jsonwebtoken')

//protected routes 

module.exports = (req , res , next)=>{
    try{
        const authheader = req.headers.authorization ;
        if(!authheader || !authheader.startsWith("Bearer")){
            return res.status(401).json({message :"token not proved"});
        }
        const token  = authheader.split(' ')[1]
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        //attach user info to request

        req.user = {id :decoded.id};
        next();
    }catch(err){
        return res.status(401).json({message :"invalid or expired token "});
    }
};