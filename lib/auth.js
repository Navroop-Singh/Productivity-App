import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "pancake-planner-secret-key-12345";

export function authenticate(req) {
    let token = null;
    const auth = req.headers.authorization;
    if (auth) {
        token = auth.split(" ")[1];
    } else if (req.body && req.body.jwt) {
        token = req.body.jwt;
    }
    
    if (!token) return null;
    
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        console.error("Token verification failed:", err);
        return null;
    }
}
