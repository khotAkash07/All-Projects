//import tailwindcss from "@tailwindcss/vite";
import { useState } from "react";
import "./App.css";
import UI_Button from "../Component/Buttons";

function App() {
  let [color, setColor] = useState("skyblue");

  return (
    <>
      <div className="w-screen h-screen" style={{ backgroundColor: color }}>
        <footer>
          <button
            onClick={() => {
              setColor("red");
            }}
            className="h-10 w-30 rounded-xl p-9"
            style={{ backgroundColor: "red", marginTop: 500, marginLeft: 10 }}
          >
            Red
          </button>
          <button
            onClick={() => {
              setColor("orange");
            }}
            className="h-10 w-30 rounded-xl p-9"
            style={{
              backgroundColor: "orange",
              marginTop: 500,
              marginLeft: 10,
            }}
          >
            orange
          </button>
          <button
            onClick={() => {
              setColor("purple");
            }}
            className="h-10 w-30 rounded-xl p-9"
            style={{
              backgroundColor: "purple",
              marginTop: 500,
              marginLeft: 10,
            }}
          >
            purple
          </button>
          <button
            onClick={() => {
              setColor("olive");
            }}
            className="h-10 w-30 rounded-xl p-9"
            style={{ backgroundColor: "olive", marginTop: 500, marginLeft: 10 }}
          >
            olive
          </button>
          <button
            onClick={() => {
              setColor("blue");
            }}
            className="h-10 w-30 rounded-xl p-9"
            style={{ backgroundColor: "blue", marginTop: 500, marginLeft: 10 }}
          >
            blue
          </button>
          <button
            onClick={() => {
              setColor("green");
            }}
            className="h-10 w-30 rounded-xl"
            style={{ backgroundColor: "green", marginTop: 500, marginLeft: 10 }}
          >
            Green
          </button>
        </footer>
      </div>
    </>
  );
}

export default App;
