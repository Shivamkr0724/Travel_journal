import Entry from "./components/Entry.jsx"
import Navbar from "./components/Navbar.jsx"
import data from "./data.js"

export default function App(){

  const location = data.map((info) => {
    return (<Entry key = {info.id} 
                  {...info}        
    />
 )
  })
  return(
    <>
    <Navbar/>
    {location}
    </>
   
  )
}