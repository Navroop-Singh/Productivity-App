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
            const { documentId, userDocumentId } = req.query;

            if (!userDocumentId) {
                return res.status(400).json({ error: "userDocumentId is required" });
            }

            // SINGLE SESSION
            if (documentId) {
                const session = await prisma.workSession.findUnique({
                    where: { documentId },
                    include: { user: true }
                });

                if (!session) {
                    return res.status(404).json({ error: "Session not found" });
                }

                // Ownership check
                if (session.userDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this session" });
                }

                return res.status(200).json({
                    data: {
                        id: session.id,
                        documentId: session.documentId,
                        sessionName: session.sessionName,
                        duration: session.duration,
                        focusScore: session.focusScore,
                        completed: session.completed,
                        createdAt: session.createdAt,
                        updatedAt: session.updatedAt,
                        users_permissions_user: {
                            id: session.user.id,
                            documentId: session.user.documentId,
                            username: session.user.username,
                            email: session.user.email
                        }
                    }
                });
            }

            // ALL SESSIONS FOR USER
            const sessions = await prisma.workSession.findMany({
                where: { userDocumentId },
                include: { user: true }
            });

            const formatted = sessions.map((session) => ({
                id: session.id,
                documentId: session.documentId,
                sessionName: session.sessionName,
                duration: session.duration,
                focusScore: session.focusScore,
                completed: session.completed,
                createdAt: session.createdAt,
                updatedAt: session.updatedAt,
                users_permissions_user: {
                    id: session.user.id,
                    documentId: session.user.documentId,
                    username: session.user.username,
                    email: session.user.email
                }
            }));

            return res.status(200).json({ data: formatted });

        } catch (error) {
            console.error("GET /api/worksession error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
    
    // ---------- POST HANDLER ----------
    else if (req.method === "POST") {
        try {
            const { session_name, duration, userDocumentId } = req.body;
            if (!session_name || duration === undefined || !userDocumentId) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const session = await prisma.workSession.create({
                data: {
                    sessionName: session_name,
                    duration: String(duration),
                    userDocumentId,
                    completed: false
                }
            });

            return res.status(200).json({
                data: {
                    id: session.id,
                    documentId: session.documentId,
                    sessionName: session.sessionName,
                    duration: session.duration,
                    completed: session.completed
                }
            });
        } catch (error) {
            console.error("POST /api/worksession error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- PUT HANDLER ----------
    else if (req.method === "PUT") {
        try {
            const { documentId, userDocumentId, ...fieldsToUpdate } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "documentId and userDocumentId are required" });
            }
            
            // Fetch session for ownership check
            const session = await prisma.workSession.findUnique({
                where: { documentId }
            });

            if (!session) {
                return res.status(404).json({ error: "Session not found" });
            }

            if (session.userDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this session" });
            }

            // Prepare update payload
            const updateData = {};
            if (fieldsToUpdate.session_name !== undefined) updateData.sessionName = fieldsToUpdate.session_name;
            if (fieldsToUpdate.sessionName !== undefined) updateData.sessionName = fieldsToUpdate.sessionName;
            if (fieldsToUpdate.duration !== undefined) updateData.duration = String(fieldsToUpdate.duration);
            if (fieldsToUpdate.focusScore !== undefined) updateData.focusScore = Number(fieldsToUpdate.focusScore);
            if (fieldsToUpdate.completed !== undefined) updateData.completed = Boolean(fieldsToUpdate.completed);

            const updated = await prisma.workSession.update({
                where: { documentId },
                data: updateData
            });

            return res.status(200).json({
                data: {
                    id: updated.id,
                    documentId: updated.documentId,
                    sessionName: updated.sessionName,
                    duration: updated.duration,
                    focusScore: updated.focusScore,
                    completed: updated.completed
                }
            });
        } catch (error) {
            console.error("PUT /api/worksession error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- DELETE HANDLER ----------
    else if (req.method === "DELETE") {
        try {
            const { documentId, userDocumentId } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Session ID and userDocumentId are required" });
            }

            const session = await prisma.workSession.findUnique({
                where: { documentId }
            });

            if (!session) {
                return res.status(404).json({ error: "Session not found" });
            }

            if (session.userDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to delete this session" });
            }

            await prisma.workSession.delete({
                where: { documentId }
            });

            return res.status(200).json({ message: "Session successfully deleted" });
        } catch (error) {
            console.error("DELETE /api/worksession error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- METHOD NOT ALLOWED ----------
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
