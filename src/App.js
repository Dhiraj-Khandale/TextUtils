// import logo from './logo.svg';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useState } from 'react';
import './App.css';
// import About from './components/About';

import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
// import { useFormState } from 'react-dom';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  let [mode, setMode] = useState('light');

  let [alert, setAlert] = useState(null);

  let showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout( () => {
      setAlert(null);
    },1500)
  }

  let toggleMode = ()=> {
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = 'grey';
      showAlert("Dark Mode has been enabled","success");
    }else{
      setMode('light');
       document.body.style.backgroundColor = 'white';
       showAlert("Light Mode has been enabled","success");
    }
    
  }
    return (
  <>
    {/* <Router> */}
      <Navbar title="textUtils" About="About" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />

      <div className="container my-3">
        {/* <Routes>
          <Route exact path="/about" element={<About />} /> */}
          {/* <Route */}
            {/* exact path="/" */}
            {/* element={ */}
              <TextForm
                showAlert={showAlert}
                heading="Enter the text to analyze below"
                mode={mode}
              />
            {/* } */}
          {/* /> */}
        {/* </Routes> */}
      </div>
    {/* </Router> */}
  </>
);
}

export default App;
