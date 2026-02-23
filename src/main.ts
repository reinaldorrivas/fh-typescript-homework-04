import { homework } from "./homework/homework";
import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = /* html */ `
  <div>
    <h1>Homework 04</h1>
  </div>
`;

homework();
