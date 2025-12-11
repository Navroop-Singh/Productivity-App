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

            // SINGLE SESSION
            if (documentId) {
                const sessionRes = await fetch(`${STRAPI_URL}/api/worksessions/${documentId}?populate=users_permissions_user`, {
                    headers: { "Authorization": `Bearer ${token}` },
                });
                const sessionData = await sessionRes.json();
                if (!sessionRes.ok) return res.status(sessionRes.status).json({ error: sessionData });

                // Ownership check
                const sessionUserDocumentId = sessionData?.data?.users_permissions_user?.documentId;
                if (sessionUserDocumentId !== userDocumentId) {
                    return res.status(403).json({ error: "Not authorized to view this session" });
                }

                return res.status(200).json(sessionData);
            }

            // ALL SESSIONS FOR USER
            const listRes = await fetch(`${STRAPI_URL}/api/worksessions?filters[users_permissions_user][documentId][$eq]=${userDocumentId}&populate=users_permissions_user`, {
                headers: { "Authorization": `Bearer ${token}` },
            });
            const listData = await listRes.json();
            if (!listRes.ok) return res.status(listRes.status).json({ error: listData });

            return res.status(200).json(listData);

        } catch (error) {
            console.error("GET /api/sessions error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
    
    // ---------- POST HANDLER ----------
    else if (req.method === "POST") {
        try {
            const { session_name, duration, userDocumentId } = req.body;
            if (!session_name || !duration || !userDocumentId) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const newSession = {
                data: {
                    sessionName: session_name,
                    duration: duration,
                    users_permissions_user: { connect: [userDocumentId] }
                },
            };

            const postRes = await fetch(`${STRAPI_URL}/api/worksessions`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(newSession),
            });

            const postData = await postRes.json();
            if (!postRes.ok) return res.status(postRes.status).json({ error: postData });

            return res.status(200).json(postData);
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
            const sessionRes = await fetch(
                `${STRAPI_URL}/api/worksessions/${documentId}?populate=users_permissions_user`,
                { headers: { "Authorization": `Bearer ${token}` } }
            );
            const sessionData = await sessionRes.json();
            if (!sessionRes.ok) return res.status(sessionRes.status).json({ error: sessionData });

            const sessionUserDocumentId = sessionData?.data?.users_permissions_user?.documentId;
            if (sessionUserDocumentId !== userDocumentId) {
                return res.status(403).json({ error: "Not authorized to update this session" });
            }

            // Prepare dynamic update object (only update fields sent)
            const updatedSession = {
                data: { ...fieldsToUpdate }
            };

            const updateRes = await fetch(`${STRAPI_URL}/api/worksessions/${documentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(updatedSession),
            });

            const updateData = await updateRes.json();
            if (!updateRes.ok) return res.status(updateRes.status).json({ error: updateData });

            return res.status(200).json(updateData);
        } catch (error) {
            console.error("PUT /api/worksession error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }


    /*
    // ---------- DELETE HANDLER FROM TASK USE AS TEMPLATE ----------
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
    */


    // ---------- METHOD NOT ALLOWED ----------
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
