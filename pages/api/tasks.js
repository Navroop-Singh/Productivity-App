// pages/api/tasks.js
export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;
    
    // retrieve token from request
    const auth = req.headers.authorization;
    if (!auth) {
        return res.status(401).json({ error: "No token found" });
    }
    const token = auth.split(" ")[1];

    // ---------- GET HANDLER ----------
    if (req.method === "GET") {
        try {
            const { documentId, userDocumentId } = req.query;

            if (!userDocumentId) {
                return res.status(400).json({ error: "userDocumentId is required" });
            }

            // SINGLE TASK
            if (documentId) {
                const taskRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}?populate=users_permissions_user`, {
                    headers: { "Authorization": `Bearer ${token}` },
                });
                const taskData = await taskRes.json();
                if (!taskRes.ok) return res.status(taskRes.status).json({ error: taskData });

                // Ownership check
                const taskUserDocumentId = taskData?.data?.users_permissions_user?.documentId;
                if (taskUserDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this task" });
                }

                return res.status(200).json(taskData);
            }

            // ALL TASKS FOR USER
            const listRes = await fetch(
                `${STRAPI_URL}/api/tasks?populate=users_permissions_user&filters[users_permissions_user][documentId][$eq]=${userDocumentId}`,
                {
                  headers: { Authorization: `Bearer ${token}` },
                }
              );
              
            const listData = await listRes.json();
            if (!listRes.ok) return res.status(listRes.status).json({ error: listData });

            return res.status(200).json(listData);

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

            const newTask = {
                data: {
                    taskName: task_name,
                    description,
                    notes,
                    entryStatus: status,
                    deadline: date,
                    users_permissions_user: { connect: [userDocumentId] }
                },
            };

            const postRes = await fetch(`${STRAPI_URL}/api/tasks`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(newTask),
            });

            const postData = await postRes.json();
            if (!postRes.ok) return res.status(postRes.status).json({ error: postData });

            return res.status(200).json(postData);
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
            const taskRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}?populate=users_permissions_user`, {
                headers: { "Authorization": `Bearer ${token}` },
            });
            const taskData = await taskRes.json();
            if (!taskRes.ok) return res.status(taskRes.status).json({ error: taskData });

            const taskUserDocumentId = taskData?.data?.users_permissions_user?.documentId;
            if (taskUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this task" });
            }

            // Update task
            const updatedTask = {
                data: { taskName: task_name, description, notes, entryStatus: status, deadline: date },
            };

            const updateRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}`, {
                method: "PUT",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(updatedTask),
            });

            const updateData = await updateRes.json();
            if (!updateRes.ok) return res.status(updateRes.status).json({ error: updateData });

            return res.status(200).json(updateData);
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

            // Step 1: Fetch the task to verify ownership
            const taskRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}?populate=users_permissions_user`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!taskRes.ok) {
                const errorData = await taskRes.json().catch(() => null);
                return res.status(taskRes.status).json({ error: errorData || "Failed to fetch task" });
            }

            const taskData = await taskRes.json();

            // Step 2: Check ownership using userDocumentId
            const taskUserDocumentId = taskData?.data?.users_permissions_user?.documentId;
            if (taskUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to delete this task" });
            }

            // Step 3: Delete the task
            const deleteRes = await fetch(`${STRAPI_URL}/api/tasks/${documentId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!deleteRes.ok) {
                const errData = await deleteRes.json().catch(() => null);
                return res.status(deleteRes.status).json({ error: errData || "Failed to delete task" });
            }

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