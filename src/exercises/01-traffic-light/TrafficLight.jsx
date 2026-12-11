import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [light, setLight] = useState("red");

  const NextLight = () => {
    setLight((prev) => {
      if (prev === "red") return "yellow";
      if (prev === "yellow") return "green";
      return "red";
    });
  };

  const beforeLight = () => {
    setLight((prev) => {
      if (prev === "red") return "green";
      if (prev === "yellow") return "red";
      return "yellow";
    });
  };

  const handleReset = () => {
    setLight("red");
  };

  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${light === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${light === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${light === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">{messages[light]}</p>

      <div className="actions">
        <button type="button" onClick={NextLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={beforeLight}>
          이전 신호
        </button>
        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
