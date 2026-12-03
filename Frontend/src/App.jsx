import { Routes, Route } from 'react-router-dom'

import Navbar from './components/UI/Navbar'

import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Task from "./pages/Task"
import Login from './components/UI/Login'
import Register from './components/UI/Register'
import AIChat from './pages/AIChat'

const App = () => {

    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/task" element={<Task />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/about" element={<About />} />

                <Route path="/service" element={<Service />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/products" element={<Products />} />

                <Route path="/ai" Component={AIChat} />

                <Route
                    path="/productDetails/:id"
                    element={<ProductDetails />}
                />
               

            </Routes>
        </>
    )
}

export default App