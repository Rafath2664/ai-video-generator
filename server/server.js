require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Replicate = require("replicate");

const app = express();

app.use(cors());
app.use(express.json());

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

app.post("/generate", async (req, res) => {
  try {

    const prompt = req.body.prompt;

    const output = await replicate.run(
      "anotherjesse/zeroscope-v2-xl",
      {
        input: {
          prompt: prompt
        }
      }
    );

    res.json({
      videoUrl: output
    });

  } catch (error) {

    console.log("FULL ERROR:");
    console.log(error);

    res.status(500).json({
      error: "Video generation failed"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});