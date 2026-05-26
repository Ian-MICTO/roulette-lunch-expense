import type { NotionFormData } from "../types";

interface SubmitFormProps {
    updateValue: (field: keyof NotionFormData, value: string) => void;
    submitNotionForm: () => void;
    values: {
        name: string;
        expenseDescription: string;
        price: string;
        tag: string;
    };
    options: {
        value: string;
        label: string;
    }[];
    selectedFood?: string;
    selectedPrice?: string;
    showSaveButton: boolean;
}

function SubmitForm({ updateValue, submitNotionForm, values, options, selectedFood, selectedPrice, showSaveButton }: SubmitFormProps) {
    return (
        <div >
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
            <p>Expense Description</p>
            <textarea
                rows={10}
                cols={25}
                onChange={e => updateValue('expenseDescription', e.target.value)} />
            <br />
            <br />
            <div>
                <label htmlFor="options">Week:</label>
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