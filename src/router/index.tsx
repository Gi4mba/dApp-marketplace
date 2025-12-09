import { Route, Routes } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />}/>
                <Route />
                <Route />
            </Routes>
        </BrowserRouter>
    )
}
