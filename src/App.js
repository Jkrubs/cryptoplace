
import { CoinDetails } from "./Components/CoinDetails/CoinDetails";
import { CoinContextProvider } from "./Components/Context/CoinContext";
import { Footer } from "./Components/Footer/Footer";
import { Header } from "./Components/Header/Header";
import { Home } from "./Components/Home/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {

  return (
    <div className="App">
      <CoinContextProvider>
        <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/coin/:id" element={<CoinDetails/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
        
      </CoinContextProvider>
     
    </div>
  );
}

export default App;
