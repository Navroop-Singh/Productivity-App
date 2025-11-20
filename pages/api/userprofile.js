

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { jwt, userDocumentId, fullname } = req.body;
    const STRAPI_URL = process.env.STRAPI_URL;
    

    try {
        const strapiRes = await fetch(`${STRAPI_URL}/api/userprofiles`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${jwt}`,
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
