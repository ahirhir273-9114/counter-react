import './Count.css';
import React, { useState } from 'react';
function Count() {
    const [val, Setval] = useState(0);

    function inc() {
        Setval(val + 1);
    }
    function reset() {
        Setval(0);
    }
    function decre() {
        Setval(val - 1);
    }

    return (
        <div className='Count'>
            <div className='all'>
                <div className='in'>
                    <h1>{val}</h1>
                </div>
                <div className='but'>
                    <button className='ad' onClick={inc}>Increment</button>
                    <button className='rs' onClick={reset}>Reset</button>
                    <button className='de' onClick={decre}>Decrement</button>
                </div>
            </div>
        </div>
    );
}

export default Count;