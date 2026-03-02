import { Fragment, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const name = "ちゃんやま";
const cats = "Tom & Jerry";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      <p>
        おい、{name}と{cats}、および{"ごま&ぱん"}よ！
      </p>
      <p>こんにちは世界！</p>
      <p>はじめまして、React！</p>
    </>
    const name ""
    <App />
  </StrictMode>,
);

// const root = createRoot(document.getElementById("root"));
// setInterval(() => {
//   root.render(<p>現在時刻：{new Date().toLocaleString()}</p>);
// }, 1000);
