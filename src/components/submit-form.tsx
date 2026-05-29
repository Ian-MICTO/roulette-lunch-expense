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
    ricePrice: number;
    setRicePrice: Dispatch<SetStateAction<number>>;
    setTotal: Dispatch<SetStateAction<number>>;
    total: number;
    baseUrl: string;
}

function SubmitForm({ updateValue, values, selectedFood, selectedPrice, showSaveButton, ricePrice, setTotal, setRicePrice, total, baseUrl }: SubmitFormProps) {

    // const [total, setTotal] = useState<number>(0);
    const [rice, setRice] = useState<Food[]>([]);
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
        fetch(`${baseUrl}/get-rice`)
            .then((res) => res.json())
            .then((resData) => {
                console.log("rice array: ", resData.data);
                if (resData.success && resData.data.length > 0) {
                    resData.data.forEach((item: Food, index: number) => {
                        setRice((prevFoods) => [...prevFoods, item]);
                        setRicePrice(Number(item.price))
                    });
                }
                // console.log("Foods total: ", foods);
            })
            .catch((err) => {
                console.log("Error loading foods: ", err)
            })
        // .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        fetch(`${baseUrl}/get-week-options`)
            .then((res) => res.json())
            .then((resData) => {
                if (resData.success && resData.data.length > 0) {
                    setWeekOptions(resData.data);
                }
            })
            .catch(err => console.error('Error fetching tags:', err))
    })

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
                riceQuantity: values.riceQuantity,
                ricePrice: values.ricePrice,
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
        const originalPrice = price;
        let ricePrice = 12 * priceQty;
        let newPrice = price + ricePrice

        console.log("originalprice: ", originalPrice)
        console.log("price: ", price)
        console.log("riceprice: ", ricePrice)
        console.log("newprice: ", newPrice)

        setTotal(newPrice)
        setRicePrice(ricePrice)
        // updateValue('price', "0");
        // updateValue('price', newPrice.toString());
        // values.price += newPrice == 0 ? currentPrice : newPrice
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
                    value={total == 0 ? selectedPrice : total}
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
                    <label htmlFor="weeks">Week:</label>
                </div>
                <div>
                    <select
                        id="weeks"
                        name="weeks"
                        value={values.week}
                        onChange={e => {
                            updateValue('week', e.target.value)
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
                    <label htmlFor="options">Tag:</label>
                </div>
                <div>
                    <select
                        id="options"
                        name="options"
                        value={values.tag}
                        onChange={e => {
                            updateValue('tag', e.target.value)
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