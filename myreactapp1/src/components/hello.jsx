// import Button from "./button"
import { useState } from 'react'

const name = 'Samuel Cobb'

const msg = <h3> Welcome to react! </h3>

function add(a, b) {
    return a + b
}

function hello({ name, courses, msg, grades, age, sch, day }) {
    // const {} = props;
    const { c1, c2, c3 } = grades
    // var person = {
    //     'pname': 'John Doe',
    //     'psch': 'Houghton',
    // }
    // const {pname, psch} = person

    const [Day, increaseDay] = useState(5)
    const [firstname, setFirstName]= useState("")
    const [lastname, setLastName]= useState("")

    function dayplusone() {
        increaseDay(Day + 1)
    }

    return <div>
        <h1 onClick={dayplusone}>{Day}</h1>
        <h1> Hello {name}! You are {age} years old</h1>
        {/* {msg} */}

        {/* {name} is a student at {sch}
        <h2>{courses}</h2>
        <h2>{grades.c1}</h2>
        <h2>{c1}</h2>
        <h2>{c2}</h2>
        <h2>{c3}</h2> */}
        {/* {props.age} */}
        {/* <Button />
        <p> This is a simple React component </p>

        {add(30,3)} */}
    </div>

}

export default hello