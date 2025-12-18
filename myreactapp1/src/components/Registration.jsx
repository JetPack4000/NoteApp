import { useState } from "react"

export default function Registration() {

    const [password, setPassword] = useState("")
    const [shortmsg, setShortMsg] = useState("")
    const [specialmsg, setSpecialMsg] = useState("")
    const [uppermsg, setUpperMsg] = useState("")
    const [lowermsg, setLowerMsg] = useState("")
    const [numbermsg, setNumberMsg] = useState("")

    function verifypwd(e) {
        setPassword(e.target.value)
        if (e.target.value.length >= 10) {
            setShortMsg("✔")
        } else {
            setShortMsg("Password is too short")
        }

        if (e.target.value.match(/[^a-zA-Z0-9]/)) {
            setSpecialMsg("✔")
        } else {
            setSpecialMsg("Needs special Character")
        }

        if (e.target.value.match(/[A-Z]/)) {
            setUpperMsg("✔")
        } else {
            setUpperMsg("Needs Uppercase Character")
        }

        if (e.target.value.match(/[a-z]/)) {
            setLowerMsg("✔")
        } else {
            setLowerMsg("Needs Lowercase Character")
        }

        if (e.target.value.match(/[0-9]/)) {
            setNumberMsg("✔")
        } else {
            setNumberMsg("Needs A Number")
        }
    }
    return <>
        <form>
            <div>
                <label>First Name</label>
                <input type="text" placeholder="First Name" required />
            </div>
            <div>
                <label>Last Name</label>
                <input type="text" placeholder="Last Name" required />
            </div>
            <div>
                <label>Email</label>
                <input type="text" placeholder="Eamil" required />
            </div>
            <div>
                <label>Gender</label>
                <input type="text" placeholder="Gender" required />
            </div>
            <div>
                <label>Password</label>
                <input type="text" placeholder="Password" onChange={(e) => verifypwd(e)} value={password} required />
            </div>
            <div>
                Password Length: {shortmsg}
                <br />
                Special Character: {specialmsg}
                <br />
                Uppercase Character: {uppermsg}
                <br />
                Lowercase Character: {lowermsg}
                <br />
                Number: {numbermsg}


            </div>
            <div>
                <button type="submit">Create Account</button>
            </div>
        </form>

    </>
}