import React, { useEffect, useState } from 'react'

function Dail({handleDialClicks}) {

    
  return (
    <div>
      <div>
        <button onClick={handleDialClicks} value={'c'} label={"clear"}>C</button>
        <button onClick={handleDialClicks} value={'d'} label={"Delete"}>D</button>
        <button onClick={handleDialClicks} value={'.'} label={"."}>.</button>
        <button onClick={handleDialClicks} value={'/'} label={"/"}>/</button>
      </div>
      <div>
        <button onClick={handleDialClicks} value={'7'} label={"7"} >7</button>
        <button onClick={handleDialClicks} value={'8'} label={"8"}>8</button>
        <button onClick={handleDialClicks} value={'9'} label={"9"}>9</button>
        <button onClick={handleDialClicks} value={'*'} label={"*"}>*</button>
      </div>
      <div>
        <button onClick={handleDialClicks} value={'4'} label={"4"}>4</button>
        <button onClick={handleDialClicks} value={'5'} label={"5"}>5</button>
        <button onClick={handleDialClicks} value={'6'} label={"6"}>6</button>
        <button onClick={handleDialClicks} value={'-'} label={"-"}>-</button>
      </div>
      <div>
        <button onClick={handleDialClicks} value={'1'} label={"1"}>1</button>
        <button onClick={handleDialClicks} value={'2'} label={"2"}>2</button>
        <button onClick={handleDialClicks} value={'3'} label={"3"}>3</button>
        <button onClick={handleDialClicks} value={'+'} label={"+"}>+</button>
      </div>
      <div>
        <button onClick={handleDialClicks} value={'0'} label={"0"}>0</button>
        <button onClick={handleDialClicks} value={'='} label={"="}>=</button>
      </div>
    </div>
  )
}

export default Dail;