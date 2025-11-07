const jwt = require('jsonwebtoken')

const authentication = (req,res,next)=>{
    // console.log(headers);
    const auth = req.headers['authorization']
    // console.log(req.headers);
    if(!auth){
        return res.status(401).json({status:false,message:"access token not valid"})
    }
    const token = auth.split(" ")[1];
    try {
        const payload = jwt.verify(token,"1234")
        // console.log(payload);
        req.user = payload
        next()
        
    } catch (error) {
    return res.status(401).json({status:false,message:"invalid or expire token"})

    }
    
}
const authorization =(requiredRole)=>{
    return (req,res,next) =>{
        if(!req.user || !req.user.role){
            return res.status(401).json({status:false,message:"your have not done authentication "})
        }
        if(req.user.role !==requiredRole){
            return res.status(403).json({ status: false, message: `access not allowed :- only ${requiredRole}s are allowed` });
        }
        next();
    }
}
    
    


module.exports = {authentication,authorization}