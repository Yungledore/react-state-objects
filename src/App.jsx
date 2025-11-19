
// activity 1 : creating and using state object
import { useState } from 'react'

// function Student(){
//   const [student, setStudent] = useState({
//     name:"reena",
//     grade: 5,
//     favrouitesubject:"math",
//     favouritecolor:"green",
//   })
//   return(
//     <div>
//       <h2>Student Details</h2>
//       <p>My name is {student.name}</p>
//       <p>I am in grade {student.grade}</p>
//       <p>my favourite subject is {student.favrouitesubject}</p>
//       <p>my favourite color is {student.favouritecolor}</p>
//     </div>
//   )
// }
// activity 2 : change state object
function Student(){
  const [student, setStudent]= useState({
    name:"reena",
    grade: 5,
    favouritecolor:"green",
    favouritesubject:"math",
  })
  const changeColor = () => {
    setStudent((prev) => ({
      ...prev,
      favouritecolor: "black",
    }))
  }
  return (
    <div>
      <h2>Student Details</h2>
      <p>My name is {student.name}</p>
      <p>I am in grade {student.grade}</p>
      <p>My favourite color is {student.favouritecolor}</p>
      <p>My favourite subject is {student.favouritesubject}</p>
      <button type="button" onClick={changeColor}>
        Click me!
      </button>
    </div>
  )
}

function App() {

  return (
    <>
  <Student/>
    </>
  )
}

export default App
