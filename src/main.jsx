import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle"
import Axios from './axios/Axios'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from "./Home/Home"
import Add from './Add/Add'
import Setting from './Add/Setting'
import Add1 from './Add/Add1'



createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />}>
          <Route path="add" element={<Add />} />
          <Route path = "add/:id/:product" element = {<Add1/>}></Route>
          <Route path="setting" element={<Setting />}></Route>
        </Route>
        <Route path="/axios" element={<Axios />}></Route>
        <Route path = "*" element = {<h1>this is not exist path and component</h1>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
