import React from 'react'
import { useState } from 'react'

export default function TextForm() {

  const convetUppercase = () => {
    let newText = Text.toUpperCase();
    setText(newText);
  }

    const handleClear = () => {
    let newText = Text.toUpperCase();
    setText("");
  }


  const convetlowercase = () => {
    let newText = Text.toLowerCase();
    setText(newText);
  }


  const handleOnClick = (e) => {
    setText(e.target.value)
  }
  const [Text, setText] = useState('')
  return (
    <>
      <div>
        <div className="mb-3">
          <label htmlFor="exampleFormControlTextarea1" className="form-label">Try to uppercase</label>
          <textarea className="form-control" id="exampleFormControlTextarea1" onChange={handleOnClick} rows="7" value={Text} placeholder='Write here to uppercase'></textarea>
        </div>
        <button className="btn btn-danger mx-1" onClick={convetUppercase}>Convert to Uppercase</button>
        <button className="btn btn-success mx-1" onClick={convetlowercase}>Convert to Lowercase</button>
        <button className="btn btn-success mx-1" onClick={handleClear}>Clear Text</button>
        <div className="container my-5" >
          <h1>This part will show the number of character and word</h1>
          <p>{Text.split(' ').length} word and {Text.length} Character</p>
        </div>
        <h3>Average time to read {0.005 * Text.split(' ').length} Minutes</h3>
        <h2>Preview: </h2>
        <p>{Text}</p>
      </div>
    </>
  )
}
