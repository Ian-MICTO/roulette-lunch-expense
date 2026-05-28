import { useEffect } from "react";
import type { NotionFormData } from "../types";

interface SubmitFormProps {
    updateValue: (field: keyof NotionFormData, value: string) => void;
    // submitNotionForm: () => void;
    values: {
        name: string;
        expenseDescription: string;
        price: string;
        tag: string;
        riceQuantity: string;
    };
    options: {
        value: string;
        label: string;
    }[];
    selectedFood?: string;
    selectedPrice?: string;
    showSaveButton: boolean;
    baseUrl: string;
}

function SubmitForm({ updateValue, values, options, selectedFood, selectedPrice, showSaveButton, baseUrl }: SubmitFormProps) {
    interface TagHolder {
        id: string;
        name: string;
    }

    // useEffect(() => {
    //     // fetchTagOptions(notionApiBaseUrl)
    //     fetch(`${baseUrl}/get-tag-options`)
    //         .then((res) => res.json())
    //         .then((resData) => {
    //             if (resData.success && resData.data.length > 0) {
    //                 resData.data.forEach((item: TagHolder, index: number) => {
    //                     setFoods((prevFoods) => [...prevFoods, item]);
    //                 });
    //             }
    //         })
    //         .then(setTagOptions)
    //         .catch(err => console.error('Error fetching tags:', err))
    //         .finally(() => setLoading(false))
    // }, [])

    function submitNotionForm() {
        // console.log("Form submitted: ", name, expenseDescription, day);
        fetch(`${baseUrl}/submit-notion-form`, {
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
                // riceQuantity: values.riceQuantity,
            })
        }).then((response) => response.json())
            .then(data => {
                console.log("success!", data)
                console.log(data.body)
            }).catch((err) => {
                console.log('Error: ', err)
            })
    }

    function recalculatePrice(priceQty: number, price: number) {
        const currentPrice = price;
        let ricePrice = 12 * priceQty;
        let newPrice = price + ricePrice
        values.price += newPrice == 0 ? currentPrice : newPrice
    }

    return (
        <div >
            {showSaveButton && (<div>
                <br />
                <br />
                <p>Name</p>
                <input
                    type="text"
                    id="name"
                    value={selectedFood}
                    disabled
                // onChange={e => updateValue('name', e.target.value)}
                />
                <br />
                <br />
                <p>Price</p>
                <input
                    type="number"
                    id="name"
                    value={selectedPrice}
                    disabled
                />
                <br />
                <br />
                <p>Rice Quantity</p>
                <input
                    type="number"
                    id="riceQuantity"
                    value={values.riceQuantity}
                    onChange={e => {
                        updateValue('riceQuantity', e.target.value)
                        recalculatePrice(Number(e.target.value), Number(values.price))
                    }}
                    min="0"
                />
                <br />
                <br />
                <p>Expense Description</p>
                <textarea
                    rows={10}
                    cols={25}
                    onChange={e => updateValue('expenseDescription', e.target.value)} />
                <br />
                <br />
            </div>)}
            <div>
                <label htmlFor="options">Tag:</label>
            </div>
            <div>
                <select
                    id="options"
                    name="options"
                    value={values.tag}
                    onChange={e => updateValue('tag', e.target.value)}>
                    {
                        options.map((item) => {
                            return <option key={item.value} value={item.value}>{item.label}</option>
                        })
                    }
                    {/* <option value="item1">Item 1</option>
                  <option value="item2">Item 2</option> */}
                </select>
            </div>
            <br />
            <br />
            {
                showSaveButton && (
                    <div>
                        <button onClick={submitNotionForm}>Save</button>
                    </div>
                )
            }
            <br />
            <br />
        </div>
    )
}

export default SubmitForm