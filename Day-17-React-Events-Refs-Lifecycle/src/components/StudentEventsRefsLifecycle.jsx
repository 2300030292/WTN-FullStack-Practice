import { useEffect, useRef, useState } from "react";

export default function StudentEventsRefsLifecycle() {
  const [nameInput, setNameInput] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [clickCount, setClickCount] = useState(0);
  const [statusLog, setStatusLog] = useState("Mounted");

  const nameInputRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    setStatusLog("Component mounted (useEffect [])");
    nameInputRef.current?.focus();

    return () => {
      console.log("Cleanup on unmount");
    };
  }, []);

  useEffect(() => {
    if (clickCount > 0 || submittedName) {
      setStatusLog(`Updated -> clicks: ${clickCount}, student: ${submittedName || "none"}`);
    }
  }, [clickCount, submittedName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentVal = nameInputRef.current ? nameInputRef.current.value.trim() : nameInput.trim();
    if (!currentVal) {
      nameInputRef.current?.focus();
      return;
    }
    setSubmittedName(currentVal);
    setNameInput("");
    nameInputRef.current?.focus();
  };

  const highlightBox = () => {
    setClickCount((c) => c + 1);
    if (boxRef.current) {
      boxRef.current.style.borderColor = "#2563eb";
    }
  };

  return (
    <div>
      <h2>Events, Refs & Lifecycle</h2>
      <p><strong>Lifecycle status:</strong> {statusLog}</p>

      <form onSubmit={handleSubmit} style={{ marginBottom: "12px" }}>
        <input
          ref={nameInputRef}
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Enter student name"
        />
        <button type="submit" style={{ marginLeft: "6px" }}>Submit</button>
      </form>

      <div
        ref={boxRef}
        style={{ border: "2px solid #9ca3af", padding: "12px", marginBottom: "12px" }}
      >
        <p><strong>Submitted Student:</strong> {submittedName || "None yet"}</p>
        <p><strong>Button Clicks:</strong> {clickCount}</p>
        <button type="button" onClick={highlightBox}>Click & Highlight Box</button>
      </div>
    </div>
  );
}
