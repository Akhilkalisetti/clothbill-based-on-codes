import {useState} from 'react'
function Name()
{
    const [name,setName] = useState("");
    function handelName(event)
    {
        setName(event.target.value)
        console.log("rakesh")
        console.log(name);
    }
    console.log(name)
    return (
        <div>
            <input type="text" onChange={handelName} value={name} ></input>
        </div>
    );
}
export default Name;