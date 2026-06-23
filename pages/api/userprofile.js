import prisma from "../../lib/prisma";
import { authenticate } from "../../lib/auth";

export default async function handler(req, res) {
    const decoded = authenticate(req);
    if (!decoded) {
        return res.status(401).json({ error: "No token found or invalid token" });
    }

    // ---------- GET HANDLER ----------
    if (req.method === "GET") {
        try {
            const user = await prisma.user.findUnique({
                where: { documentId: decoded.documentId },
                include: { userprofile: true }
            });

            if (!user) {
                return res.status(404).json({ error: "User not found" });
            }

            const formattedUser = {
                id: user.id,
                documentId: user.documentId,
                username: user.username,
                email: user.email,
                userprofile: user.userprofile ? {
                    id: user.userprofile.id,
                    documentId: user.userprofile.documentId,
                    fullname: user.userprofile.fullname,
                    birthday: user.userprofile.birthday,
                    pronouns: user.userprofile.pronouns,
                    activityStatus: user.userprofile.activityStatus
                } : null
            };

            return res.status(200).json([formattedUser]);
        } catch (error) {
            console.error("GET /api/userprofile error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- POST HANDLER ----------
    else if (req.method === "POST") {
        try {
            const { userDocumentId, fullname } = req.body;
            if (!userDocumentId) {
                return res.status(400).json({ error: "userDocumentId is required" });
            }

            // Check if profile already exists for this user
            const existingProfile = await prisma.userProfile.findUnique({
                where: { userDocumentId }
            });

            if (existingProfile) {
                return res.status(200).json({
                    success: true,
                    profile: {
                        data: {
                            id: existingProfile.id,
                            documentId: existingProfile.documentId,
                            fullname: existingProfile.fullname
                        }
                    }
                });
            }

            const profile = await prisma.userProfile.create({
                data: {
                    userDocumentId,
                    fullname: fullname || "",
                    activityStatus: "online"
                }
            });

            return res.status(200).json({
                success: true,
                profile: {
                    data: {
                        id: profile.id,
                        documentId: profile.documentId,
                        fullname: profile.fullname
                    }
                }
            });
        } catch (err) {
            console.error("UserProfile POST error:", err);
            return res.status(500).json({ error: "Server error" });
        }
    }

    // ---------- PUT HANDLER ----------
    else if (req.method === "PUT") {
        try {
            const { documentId, fullname, birthday, pronouns, activityStatus } = req.body;
            if (!documentId) {
                return res.status(400).json({ error: "Document ID required" });
            }

            const existingProfile = await prisma.userProfile.findUnique({
                where: { documentId }
            });

            if (!existingProfile) {
                return res.status(404).json({ error: "Profile not found" });
            }

            const updated = await prisma.userProfile.update({
                where: { documentId },
                data: {
                    fullname: fullname !== undefined ? fullname : existingProfile.fullname,
                    birthday: birthday !== undefined ? birthday : existingProfile.birthday,
                    pronouns: pronouns !== undefined ? pronouns : existingProfile.pronouns,
                    activityStatus: activityStatus !== undefined ? activityStatus : existingProfile.activityStatus
                }
            });

            return res.status(200).json({
                data: {
                    id: updated.id,
                    documentId: updated.documentId,
                    fullname: updated.fullname,
                    birthday: updated.birthday,
                    pronouns: updated.pronouns,
                    activityStatus: updated.activityStatus
                }
            });
        } catch (error) {
            console.error("PUT /api/userprofile error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // Method Not Allowed
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
