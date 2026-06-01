import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { Food, NotionFormData, TagOption, WeekOption } from "../types";

interface SubmitFormProps {
    updateValue: (field: keyof NotionFormData, value: string) => void;
    // submitNotionForm: () => void;
    values: NotionFormData;
    // optionsTag: TagOption[];
    // optionsWeek: WeekOption[];
    selectedFood?: string;
    selectedPrice?: string;
    showSaveButton: boolean;
    rice: Food[];
    // setRicePrice: Dispatch<SetStateAction<number>>;
    setTotal: Dispatch<SetStateAction<number>>;
    total: number;
    baseUrl: string;
}

function SubmitForm({
    updateValue,
    values,
    selectedFood,
    selectedPrice,
    showSaveButton,
    setTotal,
    total,
    rice,
    baseUrl
}: SubmitFormProps) {

    // const [total, setTotal] = useState<number>(0);
    // const [rice, setRice] = useState<Food[]>([]);
    const [ricePrice, setRicePrice] = useState<number>(0);
    const [tagOptions, setTagOptions] = useState<TagOption[]>([]);
    const [weekOptions, setWeekOptions] = useState<WeekOption[]>([]);

    useEffect(() => {
        // fetchTagOptions(notionApiBaseUrl)
        fetch(`${baseUrl}/get-tag-options`)
            .then((res) => res.json())
            .then((resData) => {
                if (resData.success && resData.data.length > 0) {
                    setTagOptions(resData.data);
                }
            })
            .catch(err => console.error('Error fetching tags:', err))
    }, [])

    useEffect(() => {
        fetch(`${baseUrl}/get-week-options`)
            .then((res) => res.json())
            .then((resData) => {
                if (resData.success && resData.data.length > 0) {
                    setWeekOptions(resData.data);
                }
            })
            .catch(err => console.error('Error fetching weeks:', err))
    }, [])

    // Initialize ricePrice when rice data is available
    useEffect(() => {
        if (rice && rice.length > 0 && rice[0]?.price) {
            setRicePrice(Number(rice[0].price));
        }
    }, [rice])

    function submitNotionForm() {
        // console.log("Form submitted: ", values.name, values.expenseDescription, values.price, values.tag, values.riceQuantity, values.ricePrice, values.week);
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
                riceQuantity: values.riceQuantity,
                ricePrice: values.ricePrice,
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

    function recalculatePrice(priceQty: number, price: number) {
        const basePrice = rice ? Number(rice[0]?.price) : ricePrice;
        const newRicePrice = basePrice * priceQty;
        const priceTotal = price + newRicePrice;
        console.log("basePrice per unit: ", basePrice)

        console.log("price: ", price)
        console.log("riceprice: ", ricePrice)
        console.log("newprice: ", priceTotal) //total: food + rice(qty)
        console.log("total: ", total)

        setRicePrice(newRicePrice)
        setTotal(priceTotal)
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
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <div>
                        <p>Rice Price</p>
                        <input
                            type="number"
                            id="ricePrice"
                            value={ricePrice}
                            disabled
                            style={{ width: 50, alignContent: "left" }}
                        />
                    </div>
                    <div style={{ width: 19 }}></div>
                    <div>
                        <p>Quantity</p>
                        <input
                            type="number"
                            id="riceQuantity"
                            value={values.riceQuantity}
                            onChange={e => {
                                updateValue('riceQuantity', e.target.value)
                                // updateValue('price', "0")
                                console.log("rice object: ", rice)
                                recalculatePrice(Number(e.target.value), Number(values.price))
                            }}
                            min="0"
                            style={{ width: 30 }}
                        />
                    </div>
                </div>
                <br />
                <br />
                <p>Total</p>
                <input
                    type="number"
                    id="total"
                    value={total == 0 ? Number(selectedPrice) : total}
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
                    <label htmlFor="tags">Tag:</label>
                </div>
                <div>
                    <select
                        id="tags"
                        name="tags"
                        value={values.tag}
                        onChange={e => {
                            updateValue('tag', e.target.value)
                        }}>
                        {
                            tagOptions.map((item) => {
                                return <option key={item.id} value={item.name}>{item.name}</option>
                            })
                        }
                        {/* <option value="item1">Item 1</option>
                  <option value="item2">Item 2</option> */}
                    </select>
                </div>
                <div>
                    <label htmlFor="weeks">Week:</label>
                </div>
                <div>
                    <select
                        id="weeks"
                        name="weeks"
                        value={values.week}
                        onChange={e => {
                            updateValue('week', e.target.value)
                            console.log("week selected: ", e.target.value)
                        }}>
                        {
                            weekOptions.map((item) => {
                                return <option key={item.id} value={item.name}>{item.name}</option>
                            })
                        }
                        {/* <option value="item1">Item 1</option>
                  <option value="item2">Item 2</option> */}
                    </select>
                </div>
            </div>)}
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