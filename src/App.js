import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import About from './components/About';

function App() {
  const [Mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (Mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#393E46";
      showAlert("Dark mode enabled successfully", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode enabled successfully", "success");
    }
  };

  return (
    <Router>
      <Navbar title="TextUtils" aboutText="About Us" Mode={Mode} toggleMode={toggleMode} />
      <Alert alert={alert} />

      <div className="container my-3">
        <Routes>
          <Route exat path="/" element={<TextForm showAlert={showAlert} heading="Enter the text to analyze below" Mode={Mode} />} />
          <Route exat path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
