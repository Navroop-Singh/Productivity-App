// pages/api/habits.js

export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;

    // --------------------
    // GET habit by documentId
    // --------------------
    if (req.method === "GET") {
        try {
            const { documentId } = req.query;
            if (!documentId) {
                return res.status(400).json({ error: "Habit ID is required" });
            }

            const strapiRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}?populate=*`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });

            const data = await strapiRes.json();

            if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });
            return res.status(200).json(data.data);
        } catch (error) {
            console.error("Error fetching habit:", error);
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
            } = req.body;
            if (!habit_name || !habit_cycle) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const newHabit = {
                data: {
                    habitName: habit_name,
                    habitTarget: Number(habit_target),
                    habitCycle: habit_cycle,
                    habitProgress: Number(habit_progress) || 0,
                    habitDescription: habit_description || "",
                    entryImage: entry_image || null,
                },
            };

            const strapiRes = await fetch(`${STRAPI_URL}/api/habits`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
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
            const { documentId, habit_name, habit_target, habit_cycle, habit_progress, habit_description, entry_image } = req.body;

            if (!documentId) {
                return res.status(400).json({ error: "Habit ID is required" });
            }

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

            const strapiRes = await fetch(`${STRAPI_URL}/api/habits/${documentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedHabit),
            });

            const data = await strapiRes.json();
            if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });

            return res.status(200).json(data);
        } catch (error) {
            console.error("Error updating habit:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }


    }

    

    // --------------------
    // Method not allowed
    // --------------------
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
