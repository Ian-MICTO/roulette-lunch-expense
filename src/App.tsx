import './App.css'
import FoodSpinner from './components/food-spinner';
import SubmitForm from './components/submit-form';

import { useState } from 'react'
import type { NotionFormData } from './types';


function App() {
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  const [values, setValues] = useState<NotionFormData>({
    'name': "",
    'expenseDescription': "",
    'price': "0",
    'tag': "test",
    'riceQuantity': "0"
  });

  const notionApiBaseUrl = "http://localhost:4000"
  // const notionApiBaseUrl = "http://localhost:4000/submit-notion-form"


  const tagOptions = [
    { value: "real", label: "Real Data" },
    { value: "test", label: "Test Data" }
  ]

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
            baseUrl={notionApiBaseUrl}
          />
          <SubmitForm
            updateValue={updateValue}
            // submitNotionForm={submitNotionForm}
            values={values}
            options={tagOptions}
            selectedFood={values.name}
            selectedPrice={values.price}
            showSaveButton={showSaveButton}
            baseUrl={notionApiBaseUrl}
          />
        </div>
      </div>
    </>
  )
}

export default App
