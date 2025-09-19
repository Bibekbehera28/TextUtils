import React, {useState} from 'react'

export default function TextForm({heading,Mode,showAlert}) {
    const handleUpClick = () => {
        // console.log("UpperCase was clicked");
        const newText = text.toUpperCase();
        setText(newText);
        showAlert("Text is converted to upper case","success")
    }
    const handleLpClick = () => {
        const newText = text.toLowerCase();
        setText(newText);
        showAlert("Text is converted to lower case","success")
    }
    const handleClearClick = () => {
        const newText = "";
        setText(newText);
        showAlert("Text is cleared","success")
    }

    const handleTitleCase = () => {
        const newText = text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + 
        word.slice(1)).join(' ');
        setText(newText);
        showAlert("Text is converted to Title case","success")
    }
    const handleExtraSpace = ()=> {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        showAlert("Extra space is removed","success")
    }
    const handleOnChange = (event) => {
        console.log("OnChange");
        setText(event.target.value);
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        showAlert("Text is copied to clipboard","success")
    }
    const [text,setText] = useState("");

    // text = "new text"; // wrong way
    // setText("new text"); // correct way
    return (
    <>
    <div className="container" style={{color : Mode === "dark" ? "white" : "black"}}>
        <h1 className='mb 4'>{heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value = {text} style={{backgroundColor : Mode === "dark" ? "#393E46" : "white", color : Mode === "dark" ? "white" : "black"}} onChange = {handleOnChange} id="myBox" rows="10"></textarea>
        <button disabled = {text.length === 0} className="btn btn-secondary my-3 me-2" onClick={handleUpClick}>Upper Case</button>
        <button disabled = {text.length === 0} className="btn btn-secondary my-3 me-2" onClick={handleLpClick}>Lower Case</button>
        <button disabled = {text.length === 0} className="btn btn-secondary my-3 me-2" onClick={handleClearClick}>Clear</button>
        <button disabled = {text.length === 0} className="btn btn-secondary my-3 me-2" onClick={handleTitleCase}>Title Case</button>
        <button disabled = {text.length === 0} className="btn btn-secondary my-3 me-2" onClick={handleCopy}>Copy</button>
        <button disabled = {text.length === 0} className="btn btn-secondary my-3 me-2" onClick={handleExtraSpace}>Remove Extra Space</button>
        </div>
    </div>
    <div className="container my-3" style={{color :  Mode === "dark" ? "white" : "black"}}>
        <h2>Text Summary</h2>
        <p>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length} words and {text.length} characters</p>
        <p>{text.trim() === "" ? 0 : (0.008 * text.trim().split(/\s+/).length).toFixed(2)} Minutes required to read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter somethig to preview"}</p>
    </div>
    </>
    )
}
