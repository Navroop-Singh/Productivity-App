import prisma from "../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "pancake-planner-secret-key-12345";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { action, username, email, password, fullName } = req.body;

    // ----------------- REGISTER -----------------
    if (action === "register") {
        if (!username || !email || !password) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        try {
            // Check if username or email already exists
            const existingUser = await prisma.user.findFirst({
                where: {
                    OR: [
                        { username: username },
                        { email: email }
                    ]
                }
            });

            if (existingUser) {
                return res.status(400).json({ error: { message: "Username or email already taken" } });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(password, salt);

            // Create user and profile in a transaction
            const newUser = await prisma.$transaction(async (tx) => {
                const u = await tx.user.create({
                    data: {
                        username,
                        email,
                        passwordHash,
                    }
                });

                await tx.userProfile.create({
                    data: {
                        userDocumentId: u.documentId,
                        fullname: fullName || "",
                        activityStatus: "online"
                    }
                });

                return u;
            });

            // Generate JWT
            const token = jwt.sign(
                { id: newUser.id, documentId: newUser.documentId },
                JWT_SECRET,
                { expiresIn: "30d" }
            );

            return res.status(200).json({
                jwt: token,
                user: {
                    id: newUser.id,
                    documentId: newUser.documentId,
                    username: newUser.username,
                    email: newUser.email,
                },
                userDocumentId: newUser.documentId,
                fullName: fullName || "",
            });

        } catch (error) {
            console.error("Register error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ----------------- LOGIN -----------------
    else if (action === "login") {
        const { identifier } = req.body; // can be username or email
        if (!identifier || !password) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        try {
            // Find user
            const user = await prisma.user.findFirst({
                where: {
                    OR: [
                        { username: identifier },
                        { email: identifier }
                    ]
                }
            });

            if (!user) {
                return res.status(400).json({ error: { message: "Invalid username or password" } });
            }

            // Verify password
            const isMatch = await bcrypt.compare(password, user.passwordHash);
            if (!isMatch) {
                return res.status(400).json({ error: { message: "Invalid username or password" } });
            }

            // Generate JWT
            const token = jwt.sign(
                { id: user.id, documentId: user.documentId },
                JWT_SECRET,
                { expiresIn: "30d" }
            );

            return res.status(200).json({
                jwt: token,
                user: {
                    id: user.id,
                    documentId: user.documentId,
                    username: user.username,
                    email: user.email,
                },
                userDocumentId: user.documentId,
            });

        } catch (error) {
            console.error("Login error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ----------------- INVALID ACTION -----------------
    else {
        return res.status(400).json({ error: "Invalid action" });
    }
}
