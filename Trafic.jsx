import { useContext, useEffect, useState } from 'react'

import './App.css'

function Trafic() {
  const [count, setCount] = useState(0)
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (count == 0) {
      setTime(3000)
    } else if (count == 1) {
      setTime(1000)
    } else {
      setTime(5000)
    }

    const timer = setTimeout(() => {
      setCount(prev => (prev === 2 ? 0 : prev + 1)) 
    }, time)
    return () =>clearTimeout(timer)
  });

 

  return (
    <>
    <div style={{display:'flex',flexDirection:'column',gap:'30px',justifyContent:'center',alignItems:'center', background:'black'}}>
      <div style={{ width: "125px", height: "125px", borderRadius:"50%", backgroundColor: count == 0 ? "red" : "gray" }}> </div>
      <div style={{width: "125px", height: "125px", borderRadius:"50%", backgroundColor: count == 1 ? "orange" : "gray" }}></div>
      <div style={{width: "125px", height: "125px", borderRadius:"50%", backgroundColor: count == 2 ? "green" : "gray" }}></div>

</div>
    </>
  )
}

export default Trafic