const express = require("express");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

const PRIVATE_KEY = fs.readFileSync("./keys/private.pem", "utf8");
const PUBLIC_KEY = fs.readFileSync("./keys/public.pem", "utf8");

app.post("/ui/generate", (req, res) => {
    try {
        const token = jwt.sign(
        { user: req.body.user || "ui", role: "admin" },
        PRIVATE_KEY,
        { algorithm: "RS512", expiresIn: "1h" }
        );
        res.json({ token });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

app.post("/ui/generate-with-public", (req, res) => {
    try {
        jwt.sign({ test: true }, PUBLIC_KEY, { algorithm: "RS512" });
        res.json({ error: "Impossible normalement" });
    } catch (e) {
        res.json({ expectedError: e.message });
    }
});

app.post("/ui/verify", (req, res) => {
    try {
        const decoded = jwt.verify(req.body.token, PUBLIC_KEY, {
        algorithms: ["RS512"]
        });
        res.json({ valid: true, decoded });
    } catch (e) {
        res.json({ valid: false, error: e.message });
    }
});

app.post("/ui/verify-with-private", (req, res) => {
    try {
        jwt.verify(req.body.token, PRIVATE_KEY, {
        algorithms: ["RS512"]
        });
        res.json({ error: "Impossible normalement" });
    } catch (e) {
        res.json({ expectedError: e.message });
    }
});

app.listen(4000, () => {
    console.log("Interface : http://localhost:4000");
});
