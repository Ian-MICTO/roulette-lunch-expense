import { useEffect, useState } from 'react'
import type { Food } from './types';

function FoodSpinner() {
    const [foods, setFoods] = useState<Food[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [isSpinning, setIsSpinning] = useState<boolean>(false);
    const [chosen, setChosen] = useState<Food | null>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    interface FoodHolder {
        id: string;
        name: string;
        price: number;
    }

    useEffect(() => {
        fetch('http://localhost:4000/get-food-list')
            .then((res) => res.json())
            .then((resData) => {
                console.log("foods array: ", resData.data);
                if (resData.success && resData.data.length > 0) {
                    resData.data.forEach((item: FoodHolder, index: number) => {
                        setFoods((prevFoods) => [...prevFoods, item]);
                    });
                }
                // console.log("Foods total: ", foods);
            })
            .catch((err) => {
                console.log("Error loading foods: ", err)
            })
            .finally(() => setLoading(false));
    }, []);

    const startRandomizer = () => {
        if (foods.length === 0 || isSpinning) return;

        setIsSpinning(true);
        setChosen(chosen); // Keep current choice if it's still valid

        let speed = 50;
        let cycles = 0;
        const totalCycles = 30 + Math.floor(Math.random() * 15);

        const cycle = () => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % foods.length);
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
                // setChosen(foods[currentIndex]);
                // console.log("Chosen food: ", chosen)
                const finalIndex = (currentIndex + totalCycles) % foods.length;
                setChosen(foods[finalIndex]);  // ✅ Now it matches!
            }
        };

        setTimeout(cycle, speed);
    }

    if (loading) return <p>Gathering prize pool from Notion...</p>
    if (foods.length === 0) return <p>No items found in your Notion database.</p>;

    return (
        <div>

            <p>Annyeong ulam seyo?</p>

            {/* Visual Display Board */}
            <div>
                <div style={{
                    backgroundColor: isSpinning ? '' : '',
                    transform: isSpinning ? 'scale(1.05)' : 'scale(1)',
                    marginTop: '20px',
                }}>
                    <span >{foods[currentIndex].name}</span>
                    {/* <span >${foods[currentIndex].price.toFixed(2)}</span> */}
                </div>
            </div>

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
                    'border-radius': '30px',
                    cursor: isSpinning ? 'not-allowed' : 'pointer',
                    width: '250px',
                }}
            >
                {isSpinning ? 'Spinning...' : 'HELP HANNA! 😫'}
            </button>

            {/* Chosen Modal/Message */}
            {
                chosen && !isSpinning && (
                    <div>
                        <strong>{chosen.name}</strong> was chosen!
                    </div>
                )
            }
        </div >
    );
}
export default FoodSpinner