import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";

const Aluno = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (localStorage.getItem("count") == null) {
      localStorage.setItem("count", "0");
    }
    document.title = `clicou ${count} vezes`;
  }, []);

  useEffect(() => {
    localStorage.setItem("count", Number(count));
    document.title = `clicou ${count} vezes`;
    console.log(`clicou ${count} vezes`);
  }, [count]);

  const countHandleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div>
      <Button onClick={countHandleClick}>Click {count} times</Button>
    </div>
  );
};

export default Aluno;
