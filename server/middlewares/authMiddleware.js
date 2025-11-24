import JWT from "jsonwebtoken";

async function authenticate(req, res, next){
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer")){
            return res.status(400).json({message: "Token not provided!"});
        };

        const token = authHeader.split(" ")[1];
        const decoded = JWT.sign(token, process.env.JWT_SECRET_KEY);
        req.user = decoded.id;

        next();
    }catch(erroro){
        res.status(400).json({message: "Invalid Token!"})
    }
};


export default authenticate;


