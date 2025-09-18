import Random from "./components/Random";
import Tag from "./components/Tag";

function App() {
  

  return (
      <div>
        <h1 className="head">Random GIFS</h1>
        <div>
          <Random></Random>
          <Tag></Tag>
        </div>
      </div>
  );
}

export default App
