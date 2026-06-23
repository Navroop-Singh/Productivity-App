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

            // SINGLE TASK
            if (documentId) {
                const task = await prisma.task.findUnique({
                    where: { documentId },
                    include: { user: true }
                });

                if (!task) {
                    return res.status(404).json({ error: "Task not found" });
                }

                // Ownership check
                if (task.userDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this task" });
                }

                return res.status(200).json({
                    data: {
                        id: task.id,
                        documentId: task.documentId,
                        taskName: task.taskName,
                        description: task.description,
                        notes: task.notes,
                        entryStatus: task.entryStatus,
                        deadline: task.deadline,
                        users_permissions_user: {
                            id: task.user.id,
                            documentId: task.user.documentId,
                            username: task.user.username,
                            email: task.user.email
                        }
                    }
                });
            }

            // ALL TASKS FOR USER
            const tasks = await prisma.task.findMany({
                where: { userDocumentId },
                include: { user: true }
            });

            const formatted = tasks.map((task) => ({
                id: task.id,
                documentId: task.documentId,
                taskName: task.taskName,
                description: task.description,
                notes: task.notes,
                entryStatus: task.entryStatus,
                deadline: task.deadline,
                users_permissions_user: {
                    id: task.user.id,
                    documentId: task.user.documentId,
                    username: task.user.username,
                    email: task.user.email
                }
            }));

            return res.status(200).json({ data: formatted });

        } catch (error) {
            console.error("GET /api/tasks error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- POST HANDLER ----------
    else if (req.method === "POST") {
        try {
            const { task_name, description, notes, status, date, userDocumentId } = req.body;
            if (!task_name || !status || !userDocumentId) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const task = await prisma.task.create({
                data: {
                    taskName: task_name,
                    description: description || "",
                    notes: notes || "",
                    entryStatus: status,
                    deadline: date || null,
                    userDocumentId
                }
            });

            return res.status(200).json({
                data: {
                    id: task.id,
                    documentId: task.documentId,
                    taskName: task.taskName,
                    description: task.description,
                    notes: task.notes,
                    entryStatus: task.entryStatus,
                    deadline: task.deadline
                }
            });
        } catch (error) {
            console.error("POST /api/tasks error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- PUT HANDLER ----------
    else if (req.method === "PUT") {
        try {
            const { documentId, task_name, description, notes, status, date, userDocumentId } = req.body;
            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Task ID and userDocumentId are required" });
            }

            // Fetch task for ownership check
            const task = await prisma.task.findUnique({
                where: { documentId }
            });

            if (!task) {
                return res.status(404).json({ error: "Task not found" });
            }

            if (task.userDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this task" });
            }

            // Update task
            const updated = await prisma.task.update({
                where: { documentId },
                data: {
                    taskName: task_name !== undefined ? task_name : task.taskName,
                    description: description !== undefined ? description : task.description,
                    notes: notes !== undefined ? notes : task.notes,
                    entryStatus: status !== undefined ? status : task.entryStatus,
                    deadline: date !== undefined ? date : task.deadline
                }
            });

            return res.status(200).json({
                data: {
                    id: updated.id,
                    documentId: updated.documentId,
                    taskName: updated.taskName,
                    description: updated.description,
                    notes: updated.notes,
                    entryStatus: updated.entryStatus,
                    deadline: updated.deadline
                }
            });
        } catch (error) {
            console.error("PUT /api/tasks error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- DELETE HANDLER ----------
    else if (req.method === "DELETE") {
        try {
            const { documentId, userDocumentId } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Task ID and userDocumentId are required" });
            }

            // Fetch task for ownership check
            const task = await prisma.task.findUnique({
                where: { documentId }
            });

            if (!task) {
                return res.status(404).json({ error: "Task not found" });
            }

            // Check ownership using userDocumentId
            if (task.userDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to delete this task" });
            }

            // Delete the task
            await prisma.task.delete({
                where: { documentId }
            });

            return res.status(200).json({ message: "Task successfully deleted" });

        } catch (error) {
            console.error("Error deleting task:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- METHOD NOT ALLOWED ----------
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}