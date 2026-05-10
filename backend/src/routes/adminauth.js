import jwt from 'jsonwebtoken'
const isAdmin = (req, res, next) => {
    try {
        const auth = req.headers['authorization'];
        if (!auth) {
            return res.status(403)
                .json({ message: "Unauthorized , JWT token is required." })
        }
        
        const decodedToken = jwt.verify(auth , process.env.SECRET_KEY);
        req.user = decodedToken;
        next();
    } catch (error) {
        console.log('Error in Admin auth : ' + error)
    }

}

export default isAdmin;