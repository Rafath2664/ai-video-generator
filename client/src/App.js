import { useState } from "react";

function App() {

  const [prompt, setPrompt] = useState("");
  const [videos, setVideos] = useState([]);

  const generateVideo = () => {

    if (!prompt) {
      alert("Please enter a prompt");
      return;
    }

    const text = prompt.toLowerCase();

    // DORAEMON VIDEOS
    if (text.includes("doremon") || text.includes("doraemon")) {

      setVideos([
        "https://www.youtube.com/embed/59tCanO81bM",
        "https://www.youtube.com/embed/oCpJtyBWTes",
        "https://www.youtube.com/embed/G8TmEnS15qc",
        "https://www.youtube.com/embed/3ng7QE-KocQ",
        "https://www.youtube.com/embed/A8V9pJKaJ8w"
      ]);
    }

    // SHINCHAN VIDEOS
    else if (text.includes("shinchan")) {

      setVideos([
        "https://www.youtube.com/embed/x2juH8lbtgM",
        "https://www.youtube.com/embed/Li3dHohe_-g",
        "https://www.youtube.com/embed/x2juH8lbtgM",
        "https://www.youtube.com/embed/VzALAIICWI4",
        "https://www.youtube.com/embed/1v7uQs41e8Y"
      ]);
    }

    else {

      setVideos([]);
      alert("No videos found");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        minHeight: "100vh",
        padding: "30px",
        textAlign: "center",
      }}
    >

      <h1
        style={{
          fontSize: "55px",
          marginBottom: "30px",
        }}
      >
        DreamFrame AI ✨
      </h1>

      <input
        type="text"
        placeholder="Enter your prompt..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{
          width: "400px",
          padding: "15px",
          fontSize: "20px",
          borderRadius: "10px",
          border: "none",
          outline: "none",
        }}
      />

      <br />

      <button
        onClick={generateVideo}
        style={{
          marginTop: "20px",
          padding: "15px 30px",
          fontSize: "20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Generate Videos
      </button>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "40px",
        }}
      >

        {videos.map((video, index) => (

          <iframe
            key={index}
            width="400"
            height="250"
            src={video}
            title={`Video ${index}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              borderRadius: "15px",
            }}
          ></iframe>

        ))}

      </div>

    </div>
  );
}

export default App;