// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


//import "./styles.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbars from "./nav";
import Home from "./Home";
import Create from "./create";
import UserContext from "./context";
import { HashRouter, Routes, Route } from "react-router-dom";
import Deposit from "./deposit";
import Withdraw from "./withdraw";
import Alldata from "./Alldata";
import { useEffect } from "react";

export default function App() {

  // 🔑 initialize users in localStorage ONLY ONCE
  useEffect(() => {
    if (!localStorage.getItem("users")) {
      localStorage.setItem(
        "users",
        JSON.stringify([
          {
            name: "xyz",
            email: "xyz@gmail.com",
            phone: "9999999999",
            password: "xyz",
            balance: 100
          }
        ])
      );
    }
  }, []);

  return (
    <HashRouter>
      <UserContext.Provider value={{}}>
        <Navbars />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/alldata" element={<Alldata />} />
        </Routes>

      </UserContext.Provider>
    </HashRouter>
  );
}

