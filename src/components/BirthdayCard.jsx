import React from "react";
import { FaBirthdayCake } from "react-icons/fa";

const BirthdayCard = ({ name }) => {
  return (
    <div
      style={{
        width: "100%",
        padding: "50px 20px",
        background: "linear-gradient(to right, #ffc0cb, #dda0dd, #fffacd)",
        textAlign: "center",
        borderRadius: "0 0 25px 25px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <FaBirthdayCake
        style={{ fontSize: "5rem", color: "#ff69b4", marginBottom: "15px" }}
      />

      <h1
        style={{
          fontSize: "3rem",
          marginBottom: "20px",
          color: "#4b0082",
          fontFamily: "'Dancing Script', cursive",
        }}
      >
        🎉 Happy Birthday {name}! 💕 🎉
      </h1>

      <p
        style={{
          fontSize: "1.3rem",
          maxWidth: "700px",
          color: "#4b0082",
          margin: "0 auto 30px auto",
          lineHeight: "1.6",
        }}
      >
        My love, today is all about celebrating you. 💖 You’re the most
        beautiful part of my life, and every moment with you feels magical.  
        Your smile brightens my world, your love makes me stronger, and your
        presence makes everything complete. I’m so lucky to call you mine. 💕✨
      </p>

      <h2
        style={{
          fontSize: "2rem",
          marginBottom: "15px",
          color: "#ff1493",
          fontFamily: "'Dancing Script', cursive",
        }}
      >
        Why You’re So Special ✨
      </h2>

      <p
        style={{
          fontSize: "1.2rem",
          maxWidth: "700px",
          color: "#4b0082",
          margin: "0 auto",
          lineHeight: "1.6",
        }}
      >
        You’re my sunshine on cloudy days, my safe place when the world feels
        heavy, and my biggest blessing. Thank you for being you — so kind,
        so loving, so perfect for me. 💕
      </p>
    </div>
  );
};

export default BirthdayCard;
