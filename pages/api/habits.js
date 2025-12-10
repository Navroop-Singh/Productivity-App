// pages/api/habits.js
export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;

    // Retrieve auth token
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ error: "No token found" });
    const token = auth.split(" ")[1];

    // ------------------ GET ------------------
    if (req.method === "GET") {
        try {
            const { documentId, userDocumentId } = req.query;

            if (!userDocumentId) {
                return res.status(400).json({ error: "userDocumentId is required" });
            }

            // GET SINGLE HABIT
            if (documentId) {
                const habitRes = await fetch(
                    `${STRAPI_URL}/api/habits/${documentId}?populate=users_permissions_user`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                const habitData = await habitRes.json();

                if (!habitRes.ok) return res.status(habitRes.status).json({ error: habitData });

                // Ownership check
                const habitUserDocumentId = habitData?.data?.users_permissions_user?.documentId;
                if (habitUserDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this habit" });
                }

                return res.status(200).json(habitData);
            }

            // GET ALL HABITS FOR USER
            const listRes = await fetch(
                `${STRAPI_URL}/api/habits?filters[users_permissions_user][documentId][$eq]=${userDocumentId}&populate=users_permissions_user`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const listData = await listRes.json();
            if (!listRes.ok) return res.status(listRes.status).json({ error: listData });

            return res.status(200).json(listData);

        } catch (err) {
            console.error("GET /api/habits error:", err);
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
                userDocumentId,
            } = req.body;

            if (!habit_name || !habit_cycle || !userDocumentId) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const newHabit = {
                data: {
                    habitName: habit_name,
                    habitTarget: Number(habit_target),
                    habitCycle: habit_cycle,
                    habitProgress: Number(habit_progress) || 0,
                    habitDescription: habit_description || "",
                    users_permissions_user: { connect: [userDocumentId] }
                },
            };

            const postRes = await fetch(`${STRAPI_URL}/api/habits`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(newHabit),
            });

            const postData = await postRes.json();
            if (!postRes.ok) return res.status(postRes.status).json({ error: postData });

            return res.status(200).json(postData);

        } catch (err) {
            console.error("POST /api/habits error:", err);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ------------------ PUT ------------------
    else if (req.method === "PUT") {
        try {
            const {
                documentId,
                habit_name,
                habit_target,
                habit_cycle,
                habit_progress,
                habit_description,
                userDocumentId
            } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Habit ID and userDocumentId are required" });
            }

            // Fetch habit first for ownership check
            const habitRes = await fetch(
                `${STRAPI_URL}/api/habits/${documentId}?populate=users_permissions_user`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            const habitData = await habitRes.json();

            if (!habitRes.ok) return res.status(habitRes.status).json({ error: habitData });

            const habitUserDocumentId = habitData?.data?.users_permissions_user?.documentId;
            if (habitUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this habit" });
            }

            const updatedHabit = {
                data: {
                    habitName: habit_name,
                    habitTarget: Number(habit_target),
                    habitCycle: habit_cycle,
                    habitProgress: Number(habit_progress),
                    habitDescription: habit_description,
                },
            };

            const updateRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(updatedHabit),
            });

            const updateData = await updateRes.json();
            if (!updateRes.ok) return res.status(updateRes.status).json({ error: updateData });

            return res.status(200).json(updateData);

        } catch (err) {
            console.error("PUT /api/habits error:", err);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ------------------ DELETE ------------------
    else if (req.method === "DELETE") {
        try {
            const { documentId, userDocumentId } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Habit ID and userDocumentId are required" });
            }

            // Fetch habit to validate owner
            const habitRes = await fetch(
                `${STRAPI_URL}/api/habits/${documentId}?populate=users_permissions_user`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (!habitRes.ok) {
                const errData = await habitRes.json().catch(() => null);
                return res.status(habitRes.status).json({ error: errData || "Failed to fetch habit" });
            }

            const habitData = await habitRes.json();
            const habitUserDocumentId = habitData?.data?.users_permissions_user?.documentId;

            if (habitUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to delete this habit" });
            }

            // Delete habit
            const deleteRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!deleteRes.ok) {
                const errData = await deleteRes.json().catch(() => null);
                return res.status(deleteRes.status).json({ error: errData || "Failed to delete habit" });
            }

            return res.status(200).json({ message: "Habit deleted successfully" });

        } catch (err) {
            console.error("DELETE /api/habits error:", err);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ------------------ METHOD NOT ALLOWED ------------------
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}