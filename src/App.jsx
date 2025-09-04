import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import BirthdayCard from "./components/BirthdayCard";
import BirthdayMessage from "./components/BirthdayMessage";
import MediaSection from "./components/MediaSection";

function App() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const images = [
    "/images/Hmm1.jpeg",
    "/images/Hmm2.jpeg",
    "/images/Hmm3.jpeg",
    "/images/Hmm4.jpeg",
    "/images/Hmm5.jpeg",
    "/images/Hmm6.jpeg",
    "/images/Hmm7.jpeg",
  ];

  const videos = [
    "/videos/Hmm.mp4",
  ];

  return (
    <div style={{ fontFamily: "sans-serif", background: "#fffaf0", minHeight: "100vh", padding: "20px" }}>
      {/* 🎉 Confetti */}
      <Confetti
        width={dimensions.width}
        height={dimensions.height}
        numberOfPieces={200}
        gravity={0.2}
        wind={0.01}
      />

      {/* 🎶 Background Music */}
      <audio autoPlay loop controls={false}>
        <source src="/music/romantic.mp3" type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>

      {/* 🎂 Birthday Header */}
      <BirthdayCard name="OLUWATIMILEYIN 🌹" />

      {/* 💕 Animated Birthday Message */}
      <BirthdayMessage />

      {/* 📸 Gallery & 🎬 Videos */}
      <MediaSection images={images} videos={videos} />
    </div>
  );
}

export default App;
