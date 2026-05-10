import jwt from 'jsonwebtoken'

const ensureAuthenticated = (req,res, next)=>{
    const auth = req.headers['authorization']
    if(!auth){
        return res.status(403)
            .json({message : "Unauthorized , JWT token is required."})
    }
    try{
        const decodedToken = jwt.verify(auth, process.env.SECRET_KEY);
        req.user = decodedToken;
        next();
    }catch(err){
        return res.status(403).json({message: "Unauthorized , JWT token is expired or wrong."})
    }
}

export default ensureAuthenticated;