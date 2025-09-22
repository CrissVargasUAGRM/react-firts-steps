import { useState } from "react";

export const UseStateApp = () => {
    const [count, setCount] = useState(0);

    const handleClickIncrement = () => {
        setCount(count + 1);
    };

    const handleClickDecrement = () => {
        if(count === 0){
            return;
        }
        setCount(count - 1);
    };

    return (
        <div>
            <button onClick={handleClickIncrement}>
                Click en mi para incrementar con useState
            </button>
            <h1>{count}</h1>
            <button onClick={handleClickDecrement}>
                Click en mi para decrementar con useState
            </button>
        </div>
    );
};