import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import type { Food, InitialFilter, NotionFormData, Option } from '../types';
import goblinbg from '../assets/goblin2.jpg';

interface FoodSpinnerProps {
    setShowSaveButton: Dispatch<SetStateAction<boolean>>;
    updateValue: (field: keyof NotionFormData, value: string) => void;
    // setRicePrice: Dispatch<SetStateAction<number>>;
    setTotal: Dispatch<SetStateAction<number>>;
    setRice: Dispatch<SetStateAction<Food[]>>;
    rice: Food[];
    baseUrl: string;
}

function FoodSpinner({ setShowSaveButton, updateValue, setTotal, setRice, rice, baseUrl }: FoodSpinnerProps) {
    const [foods, setFoods] = useState<Food[]>([]);
    const [filteredFoods, setFilteredFoods] = useState<Food[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [isSpinning, setIsSpinning] = useState<boolean>(false);
    const [chosen, setChosen] = useState<Food | null>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [hasStarted, setHasStarted] = useState<boolean>(false);

    const [foodTypeOptions, setFoodTypeOptions] = useState<Option[]>([]);
    const [initFilter, setInitFilter] = useState<InitialFilter>({
        'type': "",
        'category': "",
    });

    const updateFilter = (field: keyof InitialFilter, value: string) => {
        setInitFilter((prevFilter) => ({
            ...prevFilter,
            [field]: value
        }));
    };

    useEffect(() => {
        const typeFilter = "";
        const priceCategoryFilter = "";

        const encodedColumn = encodeURIComponent("Price Category");

        const url = `${baseUrl}/get-food-list?type=${typeFilter}&${encodedColumn}=${priceCategoryFilter}`;

        // fetch(`${baseUrl}/get-food-list`)
        fetch(url)
            .then((res) => res.json())
            .then((resData) => {
                console.log("foods array: ", resData.data);
                if (resData.success && resData.data.length > 0) {
                    setFoods(resData.data);
                }
                // console.log("Foods total: ", foods);
            })
            .catch((err) => {
                console.log("Error loading foods: ", err)
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        fetch(`${baseUrl}/get-rice`)
            .then((res) => res.json())
            .then((resData) => {
                console.log("rice array: ", resData.data);
                if (resData.success && resData.data.length > 0) {
                    resData.data.forEach((item: Food, index: number) => {
                        setRice((prevFoods) => [...prevFoods, item]);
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
        fetch(`${baseUrl}/get-food-types`)
            .then((res) => res.json())
            .then((resData) => {
                console.log("food type options array: ", resData.data);
                if (resData.success && resData.data.length > 0) {
                    setFoodTypeOptions(resData.data);
                }
            })
            .catch(err => console.error('Error fetching tags:', err))
    }, []);

    // Filter foods based on selected type
    useEffect(() => {
        if (initFilter.type) {
            const filtered = foods.filter(food => food.tag === initFilter.type);
            setFilteredFoods(filtered);
        } else {
            setFilteredFoods(foods);
        }
    }, [initFilter.type, foods]);

    const startRandomizer = () => {
        if (filteredFoods.length === 0 || isSpinning) return;

        setIsSpinning(true);
        setChosen(chosen); // Keep current choice if it's still valid
        setHasStarted(true);

        let speed = 50;
        let cycles = 0;
        const totalCycles = 10 + Math.floor(Math.random() * 10);

        const cycle = () => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredFoods.length);
            cycles++;

            if (cycles < totalCycles) {
                if (cycles > totalCycles - 10) {
                    speed += 50;
                } else if (cycles > totalCycles - 5) {
                    speed += 100;
                }
                setTimeout(cycle, speed);
            } else {
                setIsSpinning(false);
                // setChosen(filteredFoods[currentIndex]);
                // console.log("Chosen food: ", chosen)
                const finalIndex = (currentIndex + totalCycles) % filteredFoods.length;
                setChosen(filteredFoods[finalIndex]);  // Now it matches!
                updateValue('name', filteredFoods[finalIndex].name);
                updateValue('price', filteredFoods[finalIndex].price);
                setShowSaveButton(true);
                setTotal(Number(filteredFoods[finalIndex].price) + Number(rice[0].price));
                console.log("test here!!")
            }
        };

        setTimeout(cycle, speed);
    }

    // function getRice() {
    //     fetch(`${baseUrl}/get-rice`)
    //         .then((res) => res.json())
    //         .then((resData) => {
    //             console.log("rice array: ", resData.data);
    //             if (resData.success && resData.data.length > 0) {
    //                 resData.data.forEach((item: Food, index: number) => {
    //                     setRice((prevFoods) => [...prevFoods, item]);
    //                     setRicePrice(Number(item.price))
    //                 });
    //             }
    //             // console.log("Foods total: ", foods);
    //         })
    //         .catch((err) => {
    //             console.log("Error loading foods: ", err)
    //         })
    //         .finally(() => setLoading(false));
    // }

    if (loading) return <p>Gathering prize pool from Notion...</p>
    if (foods.length === 0) return <p>No items found in your Notion database.</p>;
    if (initFilter.type && filteredFoods.length === 0) return <p>No foods found for the selected type. Try a different filter.</p>;

    return (
        <div>
            <p>Annyeong ulam seyo?</p>
            <div>
                <label htmlFor="types">Type:</label>
            </div>
            <div>
                <select
                    id="types"
                    name="types"
                    value={initFilter.type}
                    onChange={e => {
                        updateFilter('type', e.target.value)
                        console.log("type selected: ", e.target.value)
                    }}>
                    <option value="">All Foods</option>
                    {
                        foodTypeOptions.map((item) => {
                            return <option key={item.id} value={item.name}>{item.name}</option>
                        })
                    }
                </select>
            </div>
            {/* Visual Display Board */}
            {hasStarted && (
                <div>
                    <div style={{
                        backgroundColor: isSpinning ? '' : '',
                        transform: isSpinning ? 'scale(1.05)' : 'scale(1)',
                        marginTop: '20px',
                    }}>
                        <p style={{ color: 'white' }}>{filteredFoods[currentIndex]?.name}</p>
                        {/* <span >${filteredFoods[currentIndex]?.price.toFixed(2)}</span> */}
                    </div>
                </div>
            )}

            {/* Spin Button */}
            <button
                onClick={startRandomizer}
                disabled={isSpinning}
                style={{
                    backgroundColor: isSpinning ? '#9ca3af' : '#009698',
                    padding: '10px 15px',
                    marginTop: '20px',
                    marginBottom: '20px',
                    border: isSpinning ? '2px solid #9ca3af' : '2px solid #009698',
                    borderRadius: '30px',
                    cursor: isSpinning ? 'not-allowed' : 'pointer',
                    width: '250px',
                }}
            >
                {isSpinning ? 'Spinning...' : 'SPIN ROULETTE'}
            </button>

            {/* Chosen Modal/Message */}
            {
                chosen && !isSpinning && (
                    <div style={{
                        justifyItems: 'center',
                    }}>
                        <div style={{
                            width: '400px',
                            height: '200px',
                            // display: 'flex',
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${goblinbg})`,
                        }}>
                            <div style={{ height: '19vh' }}></div>
                            <strong>{chosen.name}</strong> has been chosen.
                        </div>
                    </div>
                )
            }
        </div >
    );
}
export default FoodSpinner