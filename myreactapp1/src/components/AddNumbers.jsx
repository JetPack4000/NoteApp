import { useState } from "react"

export default function AddNumbers() {

    const [num1, setNum1] = useState(0)
    const [num2, setNum2] = useState(0)
    const [result, setResult] = useState(0)

    function add(e) {
        e.preventDefault()
        setResult(parseInt(num1) + parseInt(num2))
    }

    return <>
        <form>
            Num1: {num1}
            <div>
                <label>First number = </label>
                <input type='text' onChange={(e) => setNum1(e.target.value)} value={num1} />
            </div>

            <div>
                <label>Second number = </label>
                <input type='text' onChange={(e) => setNum2(e.target.value)} value={num2} />
            </div>

            <div>
                <button onClick={add}>Add</button>
            </div>
        </form>
        <h2> Sum is {result}</h2>


    </>
}
