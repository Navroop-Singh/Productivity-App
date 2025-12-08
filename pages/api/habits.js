// pages/api/habits.js

export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;

    // retrieve token from request
    const auth = req.headers.authorization;
    if (!auth) {
        return res.status(401).json({ error: "No token found" });
    }
    const token = auth.split(" ")[1];

    // --------------------
    // GET habit by documentId
    // --------------------

    // ---------- GET HANDLER ----------
    if (req.method === "GET") {
        try {
            const { documentId, userDocumentId } = req.query;

            if (!userDocumentId) {
                return res.status(400).json({ error: "userDocumentId is required" });
            }

            // SINGLE HABIT
            if (documentId) {
                const habitRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}?populate=users_permissions_user`, {
                    headers: { "Authorization": `Bearer ${token}` },
                });
                const habitData = await habitRes.json();
                if (!habitRes.ok) return res.status(habitRes.status).json({ error: habitData });

                // Ownership check
                const habitUserDocumentId = habitData?.data?.users_permissions_user?.documentId;
                if (habitUserDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this habit" });
                }

                return res.status(200).json(habitData);
            }

            // ALL HABITS FOR USER
            const listRes = await fetch(`${STRAPI_URL}/api/habits?filters[users_permissions_user][documentId][$eq]=${userDocumentId}&populate=users_permissions_user`, {
                headers: { "Authorization": `Bearer ${token}` },
            });
            const listData = await listRes.json();
            if (!listRes.ok) return res.status(listRes.status).json({ error: listData });

            return res.status(200).json(listData);

        } catch (error) {
            console.error("GET /api/habits error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // --------------------
    // POST: create new habit
    // --------------------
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
            if (!habit_name || !habit_cycle) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const newHabit = {
                data: {
                    habitName: habit_name,
                    habitTarget: Number(habit_target) || 0,
                    habitCycle: habit_cycle,
                    habitProgress: Number(habit_progress) || 0,
                    habitDescription: habit_description || "",
                    entryImage: entry_image || null,
                    users_permissions_user: { connect: [userDocumentId] }
                },
            };

            const strapiRes = await fetch(`${STRAPI_URL}/api/habits`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(newHabit),
            });

            const data = await strapiRes.json();

            if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });
            return res.status(200).json(data);
        } catch (error) {
        console.error("Error posting to Strapi:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // --------------------
    // PUT: update existing habit
    // --------------------
    else if (req.method === "PUT") {
        try {
            const { documentId, habit_name, habit_target, habit_cycle, habit_progress, habit_description, entry_image, userDocumentId } = req.body;

            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "habit ID and userDocumentId are required" });
            }

            // Fetch habit for ownership check
            const habitRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}?populate=users_permissions_user`, {
                headers: { "Authorization": `Bearer ${token}` },
            });
            const habitData = await habitRes.json();
            if (!habitRes.ok) return res.status(habitRes.status).json({ error: habitData });

            const habitUserDocumentId = habitData?.data?.users_permissions_user?.documentId;
            if (habitUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this habit" });
            }

            // Update habit
            const updatedHabit = {
                data: {
                    habitName: habit_name,
                    habitTarget: Number(habit_target),
                    habitCycle: habit_cycle,
                    habitProgress: Number(habit_progress),
                    habitDescription: habit_description,
                    entryImage: entry_image,
                },
            };

            const updateRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}`, {
                method: "PUT",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(updatedHabit),
            });

            const updateData = await updateRes.json();
            if (!updateRes.ok) return res.status(updateRes.status).json({ error: updateData });

            return res.status(200).json(updateData);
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

            // Step 1: Fetch the habit to verify ownership
            const habitRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}?populate=users_permissions_user`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!habitRes.ok) {
                const errorData = await habitRes.json().catch(() => null);
                return res.status(habitRes.status).json({ error: errorData || "Failed to fetch habit" });
            }

            const habitData = await habitRes.json();

            // Step 2: Check ownership using userDocumentId
            const habitUserDocumentId = habitData?.data?.users_permissions_user?.documentId;
            if (habitUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to delete this habit" });
            }

            // Step 3: Delete the habit
            const deleteRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!deleteRes.ok) {
                const errData = await deleteRes.json().catch(() => null);
                return res.status(deleteRes.status).json({ error: errData || "Failed to delete habit" });
            }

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
