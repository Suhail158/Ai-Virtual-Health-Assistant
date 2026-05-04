const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const ChatSession = require("./models/ChatSession");
const { buildGuidance, trustedLinks } = require("./data/diseaseKnowledge");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mediguide";

app.use(express.json());
app.use(express.static(path.join(__dirname)));

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

app.get("/api/resources", (_req, res) => {
  res.json({
    trustedLinks
  });
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required." });
    }

    let user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      user = await User.create({
        name: name.trim(),
        email: email.toLowerCase().trim()
      });
    } else if (user.name !== name.trim()) {
      user.name = name.trim();
      await user.save();
    }

    const session = await ChatSession.create({
      userId: user._id
    });

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      sessionId: session._id
    });
  } catch (error) {
    res.status(500).json({ error: "Unable to log in right now." });
  }
});

app.post("/api/chat/query", async (req, res) => {
  try {
    const { sessionId, userMessage } = req.body;

    if (!sessionId || !userMessage) {
      return res.status(400).json({ error: "Session id and message are required." });
    }

    const session = await ChatSession.findById(sessionId);

    if (!session) {
      return res.status(404).json({ error: "Session not found." });
    }

    const guidance = buildGuidance(userMessage);

    const assistantMessage = [
      guidance.summary,
      "",
      `Possible conditions: ${guidance.possibleConditions.join(", ")}.`,
      `Explanation: ${guidance.explanation}`,
      `Precautions: ${guidance.precautions.join("; ")}.`,
      guidance.homeRemedies.length > 0
        ? `Home care ideas: ${guidance.homeRemedies.join("; ")}.`
        : "Home care ideas: none recommended before professional assessment.",
      `When to see a doctor: ${guidance.whenToSeeDoctor}`
    ].join("\n");

    session.messages.push(
      { role: "user", text: userMessage.trim() },
      { role: "assistant", text: assistantMessage }
    );
    session.lastMatchedProfiles = guidance.matchedProfiles;
    await session.save();

    res.json({
      response: {
        text: assistantMessage,
        guidance
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Unable to process the health query right now." });
  }
});

app.get("/api/sessions/:sessionId", async (req, res) => {
  try {
    const session = await ChatSession.findById(req.params.sessionId).lean();

    if (!session) {
      return res.status(404).json({ error: "Session not found." });
    }

    res.json(session);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch session." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
