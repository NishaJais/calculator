import React, { useEffect, useState } from 'react'
import DisplayScreen from './DisplayScreen'
import Dail from './Dail'

 const Calculator = () => {
    
    
     const [enteredValues, setEnteredValues] = useState('')

    const handleDialClicks = (e) =>  {

        setEnteredValues(enteredValues + e.target.value)
    }

    console.log('outside : ',enteredValues)

    useEffect(() => {
        console.log(enteredValues)
    })

  return (
    <div>
        <DisplayScreen  enteredValues={enteredValues}/>
        <Dail handleDialClicks={handleDialClicks} />

    </div>
  )
}
export default Calculator;
