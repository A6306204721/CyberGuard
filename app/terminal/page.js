"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const router = useRouter();
  const bottomRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleCommand = (cmd) => {
    const lower = cmd.toLowerCase();

    // 🔥 PHISHING COMMAND
    if (lower.includes("phishing")) {
      setLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        "Redirecting to phishing checker...",
      ]);

      setTimeout(() => {
        router.push("/phishing");
      }, 800);
      return;
    }

    // HOME COMMAND
    if (lower.includes("home")) {
      setLines((prev) => [...prev, `$ ${cmd}`, "Going to home..."]);

      setTimeout(() => {
        router.push("/");
      }, 800);
      return;
    }

    // PWD COMMAND
    if (lower === "pwd") {
      setLines((prev) => [...prev, `$ ${cmd}`, "/home/terminal"]);
      return;
    }

    // 🧹 CLEAR
    if (lower === "clear") {
      setLines([]);
      return;
    }

    // ❓ HELP
    if (lower === "help") {
      setLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        "Available commands:",
        "→ check phishing email",
        "→ home",
        "→ pwd",
        "→ clear",
      ]);
      return;
    }

    // DEFAULT
    setLines((prev) => [...prev, `$ ${cmd}`, "Command not found"]);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <>
    <div className="relative h-screen w-full overflow-hidden">

{/* Background Video */}
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute top-0 left-0 w-full h-full object-cover"
>
  <source src="/video2.mp4" type="video/mp4" />
</video>
    <div className="bg-black text-green-400 relative z-10 top-50 left-80 items-center p-4 h-[500px] w-200 border border-red-700 rounded-lg font-mono overflow-y-auto shadow-lg">
      
      <h1 className="text-green-500 mb-2">
        Welcome to CyberGuard Terminal developed by Arpit
      </h1>
      <h2 className="text-sm text-gray-400 mb-4">
        Type <span className="text-green-400">help</span> to see commands
      </h2>

      {lines.map((line, i) => (
        <div key={i}>{line}</div>
      ))}

      <div ref={bottomRef} />

      <div className="flex mt-2">
        <span className="text-green-500">
          cyberguard@terminal:~$
        </span>
        <input
          className="bg-black flex-1 outline-none ml-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          autoFocus
        />
      </div>
    </div>
    </div>
    </>
  );
}