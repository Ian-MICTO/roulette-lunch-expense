import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import type { Food } from '../types';
import goblinbg from '../assets/goblin2.jpg';

interface FoodSpinnerProps {
    setSelectedFood: Dispatch<SetStateAction<string>>;
    setSelectedAmount: Dispatch<SetStateAction<number>>;
    setShowSaveButton: Dispatch<SetStateAction<boolean>>;
}

function FoodSpinner({ setSelectedFood, setSelectedAmount, setShowSaveButton }: FoodSpinnerProps) {
    const [foods, setFoods] = useState<Food[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [isSpinning, setIsSpinning] = useState<boolean>(false);
    const [chosen, setChosen] = useState<Food | null>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [hasStarted, setHasStarted] = useState<boolean>(false);

    interface FoodHolder {
        id: string;
        name: string;
        price: number;
        week: string;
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
        setHasStarted(true);

        let speed = 50;
        let cycles = 0;
        const totalCycles = 10 + Math.floor(Math.random() * 10);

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
                setSelectedFood(foods[finalIndex].name);
                setSelectedAmount(foods[finalIndex].price);
                setShowSaveButton(true);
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
            {hasStarted && (
                <div>
                    <div style={{
                        backgroundColor: isSpinning ? '' : '',
                        transform: isSpinning ? 'scale(1.05)' : 'scale(1)',
                        marginTop: '20px',
                    }}>
                        <p style={{ color: 'white' }}>{foods[currentIndex].name}</p>
                        {/* <span >${foods[currentIndex].price.toFixed(2)}</span> */}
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
                {isSpinning ? 'Spinning...' : 'HELP HANNA 😫'}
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
                            <div style={{ height: '22vh' }}></div>
                            <strong>{chosen.name}</strong> has been chosen.
                        </div>
                    </div>
                )
            }
        </div >
    );
}
export default FoodSpinner