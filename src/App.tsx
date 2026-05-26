import './App.css'
import FoodSpinner from './components/food-spinner';
import SubmitForm from './components/submit-form';

import React, { useState } from 'react'
import type { NotionFormData } from './types';


function App() {
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  const [values, setValues] = useState<NotionFormData>({
    'name': "",
    'expenseDescription': "",
    'price': "0",
    'tag': "test"
  });

  const notionApiUrl = "http://localhost:4000/submit-notion-form"

  const tagOptions = [
    { value: "real", label: "Real Data" },
    { value: "test", label: "Test Data" }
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
        price: values.price,
        tag: values.tag,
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
            setShowSaveButton={setShowSaveButton}
            updateValue={updateValue}
          />
          <SubmitForm
            updateValue={updateValue}
            submitNotionForm={submitNotionForm}
            values={values}
            options={tagOptions}
            selectedFood={values.name}
            selectedPrice={values.price}
            showSaveButton={showSaveButton}
          />
        </div>
      </div>
    </>
  )
}

export default App
