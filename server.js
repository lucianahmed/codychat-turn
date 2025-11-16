import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 إعدادات TURN مجانية من OpenRelay
const turnConfig = {
    iceServers: [
        {
            urls: [
                "turn:global.relay.metered.ca:80",
                "turn:global.relay.metered.ca:443",
                "turn:global.relay.metered.ca:443?transport=tcp"
            ],
            username: "openrelayproject",
            credential: "openrelayproject"
        }
    ]
};

app.get("/", (req, res) => {
    res.json({
        status: "TURN Relay Server Running",
        config: turnConfig
    });
});

app.get("/ice", (req, res) => {
    res.json(turnConfig);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
    console.log(`TURN Relay API running on port ${PORT}`)
);
