// pages/api/auth.js
export default async function handler(req, res) {
    const STRAPI_URL = process.env.STRAPI_URL;

    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { action, username, email, password, fullname } = req.body;

    // ----------------- REGISTER -----------------
    if (action === "register") {
        if (!username || !email || !password || !fullname) {
        return res.status(400).json({ error: "Missing required fields" });
        }

        try {
        const strapiRes = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password, fullname }),
        });

        const data = await strapiRes.json();
        if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });

        return res.status(200).json({ jwt: data.jwt, user: data.user });
        } catch (error) {
        console.error("Register error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ----------------- LOGIN -----------------
    else if (action === "login") {
        const { identifier } = req.body; // can be username or email
        if (!identifier || !password) {
        return res.status(400).json({ error: "Missing required fields" });
        }

        try {
        const strapiRes = await fetch(`${STRAPI_URL}/api/auth/local`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ identifier, password }),
        });

        const data = await strapiRes.json();
        if (!strapiRes.ok) return res.status(strapiRes.status).json({ error: data });

        return res.status(200).json({ jwt: data.jwt, user: data.user });
        } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    // ----------------- INVALID ACTION -----------------
    else {
        return res.status(400).json({ error: "Invalid action" });
    }
}
