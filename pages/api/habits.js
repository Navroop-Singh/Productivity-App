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

            // SINGLE HABIT
            if (documentId) {
                const habit = await prisma.habit.findUnique({
                    where: { documentId },
                    include: { user: true }
                });

                if (!habit) {
                    return res.status(404).json({ error: "Habit not found" });
                }

                // Ownership check
                if (habit.userDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this habit" });
                }

                return res.status(200).json({
                    data: {
                        id: habit.id,
                        documentId: habit.documentId,
                        habitName: habit.habitName,
                        habitTarget: habit.habitTarget,
                        habitCycle: habit.habitCycle,
                        habitProgress: habit.habitProgress,
                        habitDescription: habit.habitDescription,
                        entryImage: habit.entryImage,
                        users_permissions_user: {
                            id: habit.user.id,
                            documentId: habit.user.documentId,
                            username: habit.user.username,
                            email: habit.user.email
                        }
                    }
                });
            }

            // ALL HABITS FOR USER
            const habits = await prisma.habit.findMany({
                where: { userDocumentId },
                include: { user: true }
            });

            const formatted = habits.map((habit) => ({
                id: habit.id,
                documentId: habit.documentId,
                habitName: habit.habitName,
                habitTarget: habit.habitTarget,
                habitCycle: habit.habitCycle,
                habitProgress: habit.habitProgress,
                habitDescription: habit.habitDescription,
                entryImage: habit.entryImage,
                users_permissions_user: {
                    id: habit.user.id,
                    documentId: habit.user.documentId,
                    username: habit.user.username,
                    email: habit.user.email
                }
            }));

            return res.status(200).json({ data: formatted });

        } catch (error) {
            console.error("GET /api/habits error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ------------------ POST ------------------
    else if (req.method === "POST") {
        try {
            const {
                habit_name,
                habit_target,
                habit_cycle,
                habit_progress,
                habit_description,
                entry_image,
                userDocumentId
            } = req.body;

            if (!habit_name || !habit_cycle || !userDocumentId) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const habit = await prisma.habit.create({
                data: {
                    habitName: habit_name,
                    habitTarget: Number(habit_target) || 0,
                    habitCycle: habit_cycle,
                    habitProgress: Number(habit_progress) || 0,
                    habitDescription: habit_description || "",
                    entryImage: entry_image || null,
                    userDocumentId
                }
            });

            return res.status(200).json({
                data: {
                    id: habit.id,
                    documentId: habit.documentId,
                    habitName: habit.habitName,
                    habitTarget: habit.habitTarget,
                    habitCycle: habit.habitCycle,
                    habitProgress: habit.habitProgress,
                    habitDescription: habit.habitDescription,
                    entryImage: habit.entryImage
                }
            });

        } catch (err) {
            console.error("POST /api/habits error:", err);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ------------------ PUT ------------------
    else if (req.method === "PUT") {
        try {
            const { documentId, habit_name, habit_target, habit_cycle, habit_progress, habit_description, entry_image, userDocumentId } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "habit ID and userDocumentId are required" });
            }

            // Fetch habit for ownership check
            const habit = await prisma.habit.findUnique({
                where: { documentId }
            });

            if (!habit) {
                return res.status(404).json({ error: "Habit not found" });
            }

            if (habit.userDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this habit" });
            }

            // Update habit
            const updated = await prisma.habit.update({
                where: { documentId },
                data: {
                    habitName: habit_name !== undefined ? habit_name : habit.habitName,
                    habitTarget: habit_target !== undefined ? Number(habit_target) : habit.habitTarget,
                    habitCycle: habit_cycle !== undefined ? habit_cycle : habit.habitCycle,
                    habitProgress: habit_progress !== undefined ? Number(habit_progress) : habit.habitProgress,
                    habitDescription: habit_description !== undefined ? habit_description : habit.habitDescription,
                    entryImage: entry_image !== undefined ? entry_image : habit.entryImage
                }
            });

            return res.status(200).json({
                data: {
                    id: updated.id,
                    documentId: updated.documentId,
                    habitName: updated.habitName,
                    habitTarget: updated.habitTarget,
                    habitCycle: updated.habitCycle,
                    habitProgress: updated.habitProgress,
                    habitDescription: updated.habitDescription,
                    entryImage: updated.entryImage
                }
            });
        } catch (error) {
            console.error("PUT /api/habits error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- DELETE HANDLER ----------
    else if (req.method === "DELETE") {
        try {
            const { documentId, userDocumentId } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Habit ID and userDocumentId are required" });
            }

            // Fetch habit for ownership check
            const habit = await prisma.habit.findUnique({
                where: { documentId }
            });

            if (!habit) {
                return res.status(404).json({ error: "Habit not found" });
            }

            // Check ownership using userDocumentId
            if (habit.userDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to delete this habit" });
            }

            // Delete the habit
            await prisma.habit.delete({
                where: { documentId }
            });

            return res.status(200).json({ message: "habit successfully deleted" });

        } catch (error) {
            console.error("Error deleting habit:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- METHOD NOT ALLOWED ----------
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}