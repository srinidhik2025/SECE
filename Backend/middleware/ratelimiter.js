const rateLimit=require('express-rate-limit')
const aiLimiter=rateLimit({
    windowMs:60*1000,
    limit:10,
    message:{
        success:false,
    message:"Too many requests. Please wait a minute before trying again."
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})
module.exports=aiLimiter;