import JWT from 'jsonwebtoken';

export const protect = (req, res, next) => {
    const auth = req.headers.authorization;
    const token = auth?.startwith("bearer")?auth.split("")[1]:null;

    if(!token)return res.status(401).json({message: "no token. authorization denied"});

    try{
        const decoded = JWT.verify(token,process.env.JWT_SECRETE);
        req.user = decoded.user;
        next();
    }catch{
        res.status(401).json({message:"token is not valid"});
    }
};