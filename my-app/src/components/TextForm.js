import React from 'react'
import { useState } from 'react'

export default function TextForm() {

      const convetUppercase =() => {
       let newText = Text.toUpperCase();
       setText(newText);
      }

      const handleOnClick =(e) => {
          setText(e.target.value)
      }
      const [Text, setText] = useState('')
  return (
    <div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">Try to uppercase</label>
        <textarea className="form-control" id="exampleFormControlTextarea1" onChange={handleOnClick} rows="10" value={Text} placeholder='Write here to uppercase'></textarea>
      </div>
      <button className="btn btn-danger" onClick={convetUppercase}>Convert to Uppercase</button>
    </div>
  )
}
