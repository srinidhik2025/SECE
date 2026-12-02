const jwt=require('jsonwebtoken')
const protect=(req,res,next)=>{
    try {
        const authorization = req.get('Authorization');
        const bearerToken = authorization && authorization.match(/^Bearer\s+(.+)$/i);
        const token = req.cookies.token || (bearerToken && bearerToken[1]);
        if(!token)
        {
            return res.status(401).json({msg:"please login"})
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded
        next()


    }
    catch (error) {
        res.status(401).json({msg:"Invalid token"})
    }
}
module.exports={protect}