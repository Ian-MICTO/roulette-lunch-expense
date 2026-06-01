import './App.css'
import FoodSpinner from './components/food-spinner';
import SubmitForm from './components/submit-form';

import { useEffect, useState } from 'react'
import type { Food, NotionFormData, TagOption, WeekOption } from './types';


function App() {
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [rice, setRice] = useState<Food[]>([]);

  const [values, setValues] = useState<NotionFormData>({
    'name': "",
    'expenseDescription': "",
    'price': "0",
    'tag': "test",
    'riceQuantity': "1",
    'ricePrice': "12",
    'week': "1st",
  });

  const notionApiBaseUrl = "https://js-notion-api.vercel.app"
  // const notionApiBaseUrl = "http://localhost:4000/submit-notion-form"

  // const [tagOptions, setTagOptions] = useState<TagOption[]>([]);
  // const [weekOptions, setWeekOptions] = useState<WeekOption[]>([]);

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
            // setRicePrice={setRicePrice}
            setTotal={setTotal}
            setRice={setRice}
            rice={rice}
            baseUrl={notionApiBaseUrl}
          />
          <SubmitForm
            updateValue={updateValue}
            // submitNotionForm={submitNotionForm}
            // setRicePrice={setRicePrice}
            setTotal={setTotal}
            total={total}
            values={values}
            // options={tagOptions}
            selectedFood={values.name}
            selectedPrice={values.price}
            showSaveButton={showSaveButton}
            rice={rice}
            baseUrl={notionApiBaseUrl}
          />
        </div>
      </div>
    </>
  )
}

export default App
