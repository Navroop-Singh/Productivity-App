
export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;

    if (req.method === "GET") {
        try {
        const { documentId } = req.query;
        if (!documentId) {
            return res.status(400).json({ error: "Task ID is required" });
        }

        // GET from Strapi
        const strapiRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}?populate=*`, {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
            },
        });

        const data = await strapiRes.json();
        if (!strapiRes.ok) {
            return res.status(strapiRes.status).json({ error: data });
        }

        return res.status(200).json(data.data); // Strapi wraps responses in { data: {...} }
        } catch (error) {
        console.error("Error fetching task:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    else if (req.method === "POST") {
        try {
        const { task_name, description, notes, status, date } = req.body;

        // quick validation in case required fields are missing
        if (!task_name || !status) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // Construct payload for Strapi, must match Strapi model fields
        const newTask = {
            data: {
            taskName: task_name,
            description: description,
            notes: notes,
            entryStatus: status,
            deadline: date,
            },
        };

        // POST to Strapi
        const strapiRes = await fetch(`${STRAPI_URL}/api/tasks`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            // "Authorization": `Bearer ${YOUR_TOKEN_HERE}` // will be used later
            },
            body: JSON.stringify(newTask),
        });

        const data = await strapiRes.json();

        if (!strapiRes.ok) {
            return res.status(strapiRes.status).json({ error: data });
        }

        return res.status(200).json(data);
        } catch (error) {
        console.error("Error posting to Strapi:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    else {
        res.setHeader("Allow", ["GET", "POST"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
    }
