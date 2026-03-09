import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretjwt123"
export function jwtToken(user){
    return jwt.sign(
        {userId : user.id},
        SECRET,

    )
}

export function verifyToken(token){
    return jwt.verify(token , SECRET)
}