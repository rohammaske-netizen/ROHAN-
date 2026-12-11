import express from "express";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    app: "ROHAN AI STUDIO",
    status: "online"
  });
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message required" });
  }

  res.json({
    app: "ROHAN AI STUDIO",
    message: "AI service connection is pending."
  });
});

app.listen(3000, () => {
  console.log("ROHAN AI STUDIO server started");
});