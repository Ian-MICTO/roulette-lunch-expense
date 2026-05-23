import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("")
  const [expenseDescription, setExpenseDescription] = useState("")
  const [day, setDay] = useState("")
  const notionApiUrl = "http://localhost:4000/submit-notion-form"

  const options = [
    { value: "monday", label: "Monday" },
    { value: "tuesday", label: "Tuesday" },
    { value: "wednesday", label: "Wednesday" },
    { value: "thursday", label: "Thursday" },
    { value: "friday", label: "Friday" },
    { value: "saturday", label: "Saturday" },
    { value: "sunday", label: "Sunday" }
  ]

  function submitNotionForm() {
    console.log("Form submitted: ", name, expenseDescription, day);
    fetch(notionApiUrl, {
      method: "post",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        expenseDescription: expenseDescription,
        day: day
      })
    }).then((response) => response.json())
      .then(data => {
        console.log("success!", data)
        console.log(data.body)
      }).catch((err) => {
        console.log('Error: ', err)
      })
  }

  return (
    <>
      <div className='App'>
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <h1>Add to Notion</h1>
          <p>Name</p>
          <input type="text" id="name" onChange={(e) => setName(e.target.value)} />
          <p>Expense Description</p>
          <textarea onChange={(e) => setExpenseDescription(e.target.value)} rows={10} cols={25} />
          <div>
            <label htmlFor="options">Choose an option:</label>
            <select id="options" name="options">
              {
                options.map((item) => {
                  return <option value={item.value}>{item.label}</option>
                })
              }
              {/* <option value="item1">Item 1</option>
              <option value="item2">Item 2</option> */}
            </select>
          </div>

          <div>
            <button onClick={submitNotionForm}>Submit</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
