import { useState } from 'react';
import './App.css';
import Alert from './components/Alert';
import NavBar from './components/NavBar';
import TextForm from './components/TextForm';
import About from './components/About';
// import logo from './logo.svg';

import {
  BrowserRouter,
  Routes,
  Route,
  // Link
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = (color) => {
    if (color === "dark") {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
      showAlert("Dark mode has been enabled", "success");
    }
    else if (color === "blue") {
      setMode("light");
      document.body.style.backgroundColor = "#0d6efd";
      showAlert("Blue mode has been enabled", "success");
    }
    else if (color === "green") {
      setMode("light");
      document.body.style.backgroundColor = "#198754";
      showAlert("Green mode has been enabled", "success");
    }
    else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    }
  };

  return (
    <><BrowserRouter>
      <NavBar title="TextUtils" about="About" mode={mode} toggleMode={toggleMode} />

      <Alert alert={alert} />

      <div className="container my-3">
        
          <Routes>
            <Route path="/about" element={<About />} />

            <Route path="/" element={
                <TextForm
                  showAlert={showAlert}
                  heading="Enter the text to analyse..."
                  mode={mode}
                />
              }
            />
          </Routes>
        
      </div>
    </BrowserRouter></>
  );
}

export default App;