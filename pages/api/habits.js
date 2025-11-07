export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;

    if (req.method === "POST") {
        try {
        const {
            habit_name,
            habit_target,
            habit_cycle,
            habit_progress,
            habit_description,
            entry_image,
        } = req.body;

        // check for required fields
        if (!habit_name || !habit_target || !habit_cycle) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // make object to send to Strapi
        const newHabit = {
            data: 
            {
                habitName: habit_name,
                habitTarget: Number(habit_target),
                habitCycle: habit_cycle,
                habitProgress: Number(habit_progress) || 0, 
                habitDescription: habit_description || "",
                entryImage: entry_image || null, 
            },
        };

        // POST to Strapi habits collection
        const strapiRes = await fetch(`${STRAPI_URL}/api/habits`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            // "Authorization": `Bearer ${YOUR_TOKEN_HERE}` // for later when auth is added
            },
            body: JSON.stringify(newHabit),
        });

        const data = await strapiRes.json();

        if (!strapiRes.ok) {
            return res.status(strapiRes.status).json({ error: data });
        }

        return res.status(200).json(data);
        } catch (error) {
        console.error("Error posting habit to Strapi:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    } else {
        res.setHeader("Allow", ["POST"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
