import React, { useState, useEffect } from "react";

const languages = [
  { name: "Spanish", flag: "🇪🇸" },
    { name: "French", flag: "🇫🇷" },
      { name: "German", flag: "🇩🇪" },
        { name: "Japanese", flag: "🇯🇵" },
        ];

        function App() {
          const [user, setUser] = useState("");
            const [selectedLang, setSelectedLang] = useState(null);
              const [messages, setMessages] = useState([]);
                const [input, setInput] = useState("");

                  useEffect(() => {
                      const saved = localStorage.getItem("user");
                          if (saved) setUser(saved);
                            }, []);

                              const login = () => {
                                  const name = prompt("Enter your name");
                                      if (name) {
                                            setUser(name);
                                                  localStorage.setItem("user", name);
                                                      }
                                                        };

                                                          const logout = () => {
                                                              setUser("");
                                                                  localStorage.removeItem("user");
                                                                    };

                                                                      const sendMessage = () => {
                                                                          if (!input) return;

                                                                              const newMessages = [...messages, { role: "user", text: input }];

                                                                                  const aiReply = {
                                                                                        role: "ai",
                                                                                              text: `(${selectedLang}) Good job! Try saying it again 👍`,
                                                                                                  };

                                                                                                      setMessages([...newMessages, aiReply]);
                                                                                                          setInput("");
                                                                                                            };

                                                                                                              if (!user) {
                                                                                                                  return (
                                                                                                                        <div style={{ textAlign: "center", marginTop: 50 }}>
                                                                                                                                <h1>🌍 GlobalLingua</h1>
                                                                                                                                        <button onClick={login}>Login</button>
                                                                                                                                              </div>
                                                                                                                                                  );
                                                                                                                                                    }

                                                                                                                                                      if (!selectedLang) {
                                                                                                                                                          return (
                                                                                                                                                                <div style={{ textAlign: "center" }}>
                                                                                                                                                                        <h1>Welcome, {user} 👋</h1>
                                                                                                                                                                                <button onClick={logout}>Logout</button>

                                                                                                                                                                                        <h2>Choose a Language</h2>

                                                                                                                                                                                                {languages.map((lang, i) => (
                                                                                                                                                                                                          <div key={i} style={{ margin: 10 }}>
                                                                                                                                                                                                                      <button onClick={() => setSelectedLang(lang.name)}>
                                                                                                                                                                                                                                    {lang.flag} {lang.name}
                                                                                                                                                                                                                                                </button>
                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                  ))}
                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                return (
                                                                                                                                                                                                                                                                                    <div style={{ padding: 20 }}>
                                                                                                                                                                                                                                                                                          <h2>{selectedLang} AI Tutor 🤖</h2>

                                                                                                                                                                                                                                                                                                <button onClick={() => setSelectedLang(null)}>⬅ Back</button>

                                                                                                                                                                                                                                                                                                      <div style={{ border: "1px solid gray", padding: 10, marginTop: 10 }}>
                                                                                                                                                                                                                                                                                                              {messages.map((msg, i) => (
                                                                                                                                                                                                                                                                                                                        <div key={i}>
                                                                                                                                                                                                                                                                                                                                    <b>{msg.role === "user" ? "You" : "AI"}:</b> {msg.text}
                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                      ))}
                                                                                                                                                                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                                                                                                                                                                  <input
                                                                                                                                                                                                                                                                                                                                                                          value={input}
                                                                                                                                                                                                                                                                                                                                                                                  onChange={(e) => setInput(e.target.value)}
                                                                                                                                                                                                                                                                                                                                                                                          placeholder="Type something..."
                                                                                                                                                                                                                                                                                                                                                                                                  style={{ width: "70%", marginTop: 10 }}
                                                                                                                                                                                                                                                                                                                                                                                                        />

                                                                                                                                                                                                                                                                                                                                                                                                              <button onClick={sendMessage}>Send</button>
                                                                                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                                                                    export default App;