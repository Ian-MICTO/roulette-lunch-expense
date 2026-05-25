import { useState } from 'react'
import './App.css'
import type { NotionFormData } from './types';
import FoodSpinner from './food-spinner';

function App() {
  // const [name, setName] = useState("")
  // const [expenseDescription, setExpenseDescription] = useState("")
  // const [day, setDay] = useState("")

  const [values, setValues] = useState<NotionFormData>({
    'name': "",
    'expenseDescription': "",
    'day': "Monday"
  });

  const notionApiUrl = "http://localhost:4000/submit-notion-form"

  const options = [
    { value: "Monday", label: "Monday" },
    { value: "Tuesday", label: "Tuesday" },
    { value: "Wednesday", label: "Wednesday" },
    { value: "Thursday", label: "Thursday" },
    { value: "Friday", label: "Friday" },
    { value: "Saturday", label: "Saturday" },
    { value: "Sunday", label: "Sunday" }
  ]

  function submitNotionForm() {
    // console.log("Form submitted: ", name, expenseDescription, day);
    fetch(notionApiUrl, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: values.name,
        expenseDescription: values.expenseDescription,
        day: values.day,
      })
    }).then((response) => response.json())
      .then(data => {
        console.log("success!", data)
        console.log(data.body)
      }).catch((err) => {
        console.log('Error: ', err)
      })
  }

  const updateValue = (field: keyof NotionFormData, value: string | boolean) => {
    setValues((values) => ({
      ...values,
      [field]: value.toString(),
    }))
  }

  const startSpinner = () => {

  }

  return (
    <>
      <div className='App'>
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <h1>GRUMBLING</h1>

          <FoodSpinner />


          <p>Name</p>
          <input
            type="text"
            id="name"
            onChange={e => updateValue('name', e.target.value)} />
          <p>Expense Description</p>
          <textarea
            rows={10}
            cols={25}
            onChange={e => updateValue('expenseDescription', e.target.value)} />
          <div>
            <label htmlFor="options">Choose an option:</label>
            <select
              id="options"
              name="options"
              value={values.day}
              onChange={e => updateValue('day', e.target.value)}>
              {
                options.map((item) => {
                  return <option key={item.value} value={item.value}>{item.label}</option>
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
