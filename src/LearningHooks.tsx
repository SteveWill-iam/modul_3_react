import { useCallback, useEffect, useMemo, useState } from "react";

function sortArray(arr: number[]) {
    checkRender("sortArray called");
    // Gunakan spread [...arr] agar tidak mengubah array asli
    return [...arr].sort((a, b) => a - b);
}

function LearningHooks() {
    const [counter, setCounter] = useState(0);
    const [counter2, setCounter2] = useState(0);
    const [myArray] = useState([4, 3, 5, 6, 1]); // Gunakan []

    // Membungkus dengan useMemo agar sort tidak jalan di setiap render
    const sortedArray = useMemo(() => sortArray(myArray), [myArray]);
    console.log(sortedArray);

    checkRender("-");

    const updateCounter = useMemo(() => {
        checkRender("updateCounter useMemo");
        return counter * 4;
    }, [counter]);

    const reset = useCallback(() => {
        checkRender("reset called");
        setCounter(0);
        setCounter2(0);
    }, []);

    const checking = (a: number) => {
        return a >= 3;
    }

    // PINDAHKAN LOGIKA KE SINI untuk menghindari Infinite Loop
    useEffect(() => {
        if (checking(counter) && checking(counter2)) {
            reset(); // Panggil fungsi reset yang sudah di-wrap useCallback
        }
    }, [counter, counter2, reset]);

    return (
        <div>
            <h1>Learning Hooks</h1>
            <p>Sorted: {sortedArray.join(", ")}</p>
            <p>Result Memo: {updateCounter}</p>
            <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setCounter(counter + 1)}> counter {counter} </button>
                <button onClick={() => setCounter2(counter2 + 1)}> counter2 {counter2} </button>
                <button onClick={reset}> Reset </button>
            </div>
        </div>
    );
}

export default LearningHooks;

function checkRender(label: string) {
    console.log("Rendering", Math.random().toFixed(4), label);
}