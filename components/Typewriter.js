"use client";
import { useState, useEffect } from "react";

export default function Typewriter({ text, speed = 50 }) {
  const [output, setOutput] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOutput(text.slice(0, index + 1));
      setIndex((prev) => {
        if (prev + 1 === text.length) {
          return 0; // restart
        }
        return prev + 1;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [index, text]);

  return <span>{output}|</span>;
}