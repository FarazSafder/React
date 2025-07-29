import { useState,useCallback, useEffect, useRef } from "react"
function App() {

  const [length,setlength] = useState(8);
  const [numberAllowed,setnumberAllowed] = useState(false);
  const [charAllowed,setcharAllowed] = useState(false);
  const [password,setpassword] = useState("")

  //useref hook
  const passwordref = useRef(null);

  const passwordgenerator = useCallback(()=>{
    let pas = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) str += "0123456789";
    if(charAllowed) str += '!@#$%^&*()_+-=[]{}|;:,.<>?/\\';

    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random()*str.length+1);
      pas += str.charAt(char); 
    }

    setpassword(pas);

  },[ length,numberAllowed,charAllowed,setpassword])

  const copypasswordtoclipboard = useCallback(()=>{
    passwordref.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passwordgenerator();
  },[length,charAllowed,numberAllowed,passwordgenerator])

  return (

    <>
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-8 text-orange-500 bg-gray-800">
      <h1 className="text-center text-white my-3">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input type="text" value={password} className="outline-none w-full py-1 px-3 bg-white" placeholder="password" readOnly ref={passwordref} />
        <button className="outline-none bg-orange-500 text-white px-3 py-0.5 shrink-0" onClick={copypasswordtoclipboard}>Copy</button>
      </div>
      <div className="flex gap-x-2 text-sm">
        <div className="flex items-center gap-x-1">
          <input type="range" min={8} max={20} value={length} className="cursor-pointer" onChange={(e)=>{setlength(e.target.value)}} />
          <label>Length { length }</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input type="checkbox" defaultChecked={numberAllowed} id="numberinput" onChange={()=>{setnumberAllowed((prev) => !prev)}} />
          <label>Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input type="checkbox" defaultChecked={charAllowed} id="numberinput" onChange={()=>{setcharAllowed((prev) => !prev)}} />
          <label>Characters</label>
        </div>
      </div>
    </div>
    </>

  )
}

export default App
