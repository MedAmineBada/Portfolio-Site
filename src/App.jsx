import { useState } from "react";
import "./App.css";
import Loader from "./components/loader/loader.jsx";
import Down from "./components/down/down.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Down
        message={
          "The Website is currently under maintenance, please come back later."
        }
      ></Down>
    </>
  );
}

export default App;
