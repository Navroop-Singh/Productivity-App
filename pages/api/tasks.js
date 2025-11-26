// pages/api/tasks.js
export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;
    
    // retrieve token from request
    const auth = req.headers.authorization;
    if(!auth) {
        return res.status(401).json({ error: "no token found" });
    }
    const token = auth.split(" ")[1];

    if (req.method === "GET") {
        try {
            const { documentId, userDocumentId } = req.query;
            if (!documentId || !userDocumentId) {
                return res.status(400).json({ error: "Task ID and userID is required" });
            }

            const strapiRes = await fetch(
                `${STRAPI_URL}/api/tasks/${documentId}?populate=users_permissions_user`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const strapiData = await strapiRes.json();

            
            if (!strapiRes.ok) {
                return res.status(strapiRes.status).json({ error: strapiData });
            }

            
            const taskUserId = strapiData?.data?.attributes?.users_permissions_user?.data?.id;
            if (!taskUserId) {
                console.warn("Task has no assigned user or response structure changed.");
            }

            // Authorization check
            if (taskUserId && taskUserId !== userDocumentId) {
                return res.status(403).json({ error: "You are not authorized to view this task" });
            }

            return res.status(200).json(strapiData.data);

        } catch (error) {
            console.error("Error fetching task:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    else if (req.method === "POST") {
        try {
        const { task_name, description, notes, status, date, userDocumentId } = req.body;
        if (!task_name || !status || !userDocumentId) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const newTask = {
            data: {
                taskName: task_name,
                description,
                notes,
                entryStatus: status,
                deadline: date,
                users_permissions_user: {
                    connect: [userDocumentId],
                }
                
            },
        };


        const strapiRes = await fetch(`${STRAPI_URL}/api/tasks`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,

            },
            body: JSON.stringify(newTask),
        });

        const data = await strapiRes.json();
        if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });
        return res.status(200).json(data);
        } catch (error) {
        console.error("Error posting to Strapi:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // NEXT CHECK IF PUT REQUEST WORKS
    else if (req.method === "PUT") {
        try {
        const { documentId, task_name, description, notes, status, date } = req.body;
        if (!documentId) {
            return res.status(400).json({ error: "Task ID is required" });
        }

        const updatedTask = {
            data: {
                taskName: task_name,
                description,
                notes,
                entryStatus: status,
                deadline: date,
            },
        };

        const strapiRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTask),
        });

        const data = await strapiRes.json();
        if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });

        return res.status(200).json(data);
        } catch (error) {
        console.error("Error updating task:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    else {
        res.setHeader("Allow", ["GET", "POST", "PUT"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
