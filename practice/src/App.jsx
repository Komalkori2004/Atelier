
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./component/nav";
import Home from "./pages/home"





function App() {


  return (
    <>
      <BrowserRouter>

        <Nav />


        <Routes>
        <Route path="/" element={<Home />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
