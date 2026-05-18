import React from 'react'
import Dial from './Dail';

function DisplayScreen({ enteredValues }) {


  return (
    <div>
         <label htmlFor="display"> </label>
        <input type="text" value={enteredValues} placeholder="0" id="display"  />
       

    </div>
  )
}

export default DisplayScreen;