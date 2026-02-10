const express = require("express");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(bodyParser.json());

const PRIVATE_KEY = fs.readFileSync("./keys/private.pem", "utf8");
const PUBLIC_KEY = fs.readFileSync("./keys/public.pem", "utf8");

app.post("/generate", (req, res) => {
    const payload = {
        user: req.body.user || "demo",
        role: "admin"
    };

    try {
        const token = jwt.sign(payload, PRIVATE_KEY, {
        algorithm: "RS512",
        expiresIn: "1h"
        });

        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/verify", (req, res) => {
    const token = req.body.token;

    try {
        const decoded = jwt.verify(token, PUBLIC_KEY, {
        algorithms: ["RS512"]
        });

        res.json({
        valid: true,
        decoded
        });
    } catch (err) {
        res.status(401).json({
        valid: false,
        error: err.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
