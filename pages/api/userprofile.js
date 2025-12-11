export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;
    //retrieve token from request
    let token = null;
    const auth = req.headers.authorization;
    if (auth) {
        token = auth.split(" ")[1];
    } else if (req.method === "POST" && req.body && req.body.jwt) {
        token = req.body.jwt;
    }

    //For GET and PUT, Auth Header token required
    if (!token && (req.method === "GET" || req.method === "PUT")) {
        return res.status(401).json({ error: "No token found" });
    }
    

    // ---------- GET HANDLER ----------
    if (req.method === "GET") {
        try {
            const { documentId } = req.query;
            if (!documentId) {
                return res.status(400).json({ error: "documentId is required" });
            }

            // FETCH USER PROFILE
            const profileRes = await fetch (`${STRAPI_URL}/api/users?filters[documentId][$eq]=${documentId}&populate=userprofile.users_permissions_user`, {
                headers: { "Authorization": `Bearer ${token}` },
            });
            const profileData = await profileRes.json();
            if (!profileRes.ok) return res.status(profileRes.status).json({ error: profileData });

            return res.status(200).json(profileData);

        } catch (error) {
            console.error("GET /api/userprofile error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ---------- POST HANDLER ----------
    else if (req.method === "POST") {
        try {
            const {userDocumentId, fullname } = req.body;
            const strapiRes = await fetch(`${STRAPI_URL}/api/userprofiles`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    data: {
                        fullname: fullname,
                        users_permissions_user: {
                            connect: [userDocumentId], 
                        },
                    },
                }),
            });

            const data = await strapiRes.json();

            if (!strapiRes.ok) {
                return res.status(strapiRes.status).json({
                    error: data?.error || "Failed to create user profile",
                });
            }

            return res.status(200).json({ success: true, profile: data });
        } 
        catch (err) {
            console.error("UserProfile API error:", err);
            return res.status(500).json({ error: "Server error" });
        }
    }
    // ---------- PUT HANDLER ----------
    else if (req.method === "PUT") {
        try {
            const { documentId, fullname, birthday, pronouns, activityStatus, avatarImage, streak} = req.body;
            if (!documentId) {
                return res.status(400).json({ error: "Document ID required" });
            }

            const updatedUserProfile = {
                data: {
                    fullname,
                    birthday,
                    pronouns,
                    activityStatus
                },
            };

            const putRes =  await fetch(`${STRAPI_URL}/api/userprofiles/${documentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(updatedUserProfile),
            });

            const putData =  await putRes.json();

            
            if (!putRes.ok) return res.status(putRes.status).json({ error: putData });

            return res.status(200).json(putData);
        } catch (error) {
            console.error("PUT /api/userprofile error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    } 
    //Method Not Allowed
    else {
        res.setHeader("Allow", ["GET", "POST", "PUT"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}