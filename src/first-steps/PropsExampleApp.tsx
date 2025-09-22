import { useState } from "react";
import { PropsExampleApp } from "./PropsMyButtonApp";

export const ProptsExampleApp = () => {
    const [count, setcount] = useState(0);

    const handleClick = () => {
        setcount(count + 1);
    };

    const resetValue = () => {
        setcount(0);
    };

    return (
        <div>
            <h1>
                Counters que se van actualizar separadamente
            </h1>
            <PropsExampleApp count={count} value={count} message="Click para enviar props" onClick={handleClick}/>
            <PropsExampleApp count={count} value={count} message="Click para enviar props" onClick={handleClick}/>
            <PropsExampleApp message="Click para resetear" onClick={resetValue}/>
        </div>
    );
};