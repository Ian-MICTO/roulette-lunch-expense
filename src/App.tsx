import './App.css'
import FoodSpinner from './components/food-spinner';
import SubmitForm from './components/submit-form';

import React, { useState } from 'react'
import type { NotionFormData } from './types';


function App() {
  const [selectedFood, setSelectedFood] = useState<string>("");
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  const [values, setValues] = useState<NotionFormData>({
    'name': "",
    'expenseDescription': "",
    'amount': "0",
    'week': ""
  });

  const notionApiUrl = "http://localhost:4000/submit-notion-form"

  const options = [
    { value: "1st", label: "1st Week" },
    { value: "2nd", label: "2nd Week" },
    { value: "3rd", label: "3rd Week" },
    { value: "4th", label: "4th Week" },
    { value: "5th", label: "5th Week" },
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
        amount: values.amount,
        week: values.week,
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
  // const [name, setName] = useState("")
  // const [expenseDescription, setExpenseDescription] = useState("")
  // const [day, setDay] = useState("")

  return (
    <>
      <div className='App'>
        <div style={{
          maxWidth: '500px',
          maxHeight: '100vh',
          margin: '0 auto',
        }}>
          <h1>GRUMBLIN'</h1>
          <FoodSpinner
            setSelectedFood={setSelectedFood}
            setSelectedAmount={setSelectedAmount}
            setShowSaveButton={setShowSaveButton}
          />
          <SubmitForm
            updateValue={updateValue}
            submitNotionForm={submitNotionForm}
            values={values}
            options={options}
            selectedFood={selectedFood}
            selectedPrice={selectedAmount}
            showSaveButton={showSaveButton}
          />
        </div>
      </div>
    </>
  )
}

export default App
