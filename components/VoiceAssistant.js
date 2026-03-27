"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function VoiceAssistant() {
  const recognitionRef = useRef(null);
  const router = useRouter();
  const [listening, setListening] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        console.log("User:", text);
        handleCommand(text.toLowerCase());
      };

      recognition.onend = () => setListening(false);

      recognitionRef.current = recognition;
    }
  }, []);

  const startListening = () => {
    setListening(true);
    recognitionRef.current.start();
  };

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  const sendToAI = async (text) => {
    const res = await fetch("http://localhost:5000/voice", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();
    speak(data.reply);
  };

  const handleCommand = (text) => {
    // 🛡 PHISHING PAGE
    if (text.includes("phishing") || text.includes("check email")) {
      speak("Opening phishing detection page");
      router.push("/phishing");
      return;
    }

    // 💼 CAREER PAGE
    if (text.includes("career")) {
      speak("Opening career page");
      router.push("/career");
      return;
    }

    // 🏠 HOME
    if (text.includes("home")) {
      speak("Going to home page");
      router.push("/");
      return;
    }

    // 👋 GREETING
    if (text.includes("hello") || text.includes("hi")) {
      speak("Hello! How can I help you?");
      return;
    }

    // 🤖 AI fallback
    sendToAI(text);
  };

  return (
    <div style={styles.container}>
      <button onClick={startListening} style={styles.button}>
        {listening ? "🎙️ Listening..." : "🎤 Talk"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 9999,
  },
  button: {
    padding: "14px 20px",
    borderRadius: "50px",
    background: "#000",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};