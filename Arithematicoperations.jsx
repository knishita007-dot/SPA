import React from 'react'

const Arithematicoperations = () => {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [result, setResult] = useState(null);

    const add = () => {setResult(Number(a) + Number(b));}
    const subtract = () => {setResult(Number(a) - Number(b));}
    const multiply = () => {setResult(Number(a) * Number(b));}
    const divide = () => {setResult(Number(a) / Number(b));}
    if (b === '0') {
        setResult("Division by zero is not allowed.");
    }else{
        setResult(Number(a) / Number(b));

    }
  return (
    <div>
        <h1>Arithematic Operations</h1>
        <input type="number" value={a} onChange={(e) => setA(e.target.value)} placeholder="Enter first number" />
        <input type="number" value={b} onChange={(e) => setB(e.target.value)} placeholder="Enter second number" />
        <button onClick={add}>Add</button>
        <button onClick={subtract}>Subtract</button>
        <button onClick={multiply}>Multiply</button>
        <button onClick={divide}>Divide</button>
        <p>Result: {result}</p>
    </div>
  )
}

export default Arithematicoperations
