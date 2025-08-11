import React, { useState, useEffect } from "react";
import Producto from "./Producto";
import Carrito from "./Carrito";
import './Css/App.css'

const productosDemo = [ 
    { id: 1, nombre: 'Tarjeta Gráfica RTX 4070', precio: 2800 },
    { id: 2, nombre: 'Procesador AMD Ryzen 7 5800X', precio: 1600 },
    { id: 3, nombre: 'Placa Base ASUS ROG', precio: 900 },
    { id: 4, nombre: 'Memoria RAM 16GB DDR4', precio: 300 },
]

function App() {
    const [productos,setProductos] = useState([])

        useEffect(() => {
            fetch('https://localhost:3000/api/productos')
            .then(res => res.json())
            .then(data => setProductos(data))
            .catch(console.error)
        }, [])

    const [carrito,setCarrito] = useState([])

    const agregarAlCarrito = (producto) => {
        setCarrito((prevCarrito) => [...prevCarrito,producto])
    }

    const eliminarDelCarrito = (id) => {
        setCarrito((prevCarrito) => 
        prevCarrito.filter((producto) => producto.id !== id)
        )
    }

    const finalizarCompra = () => {
        if (carrito.length === 0) {
            alert('Tu carrito está vacío.')
            return
        }

        const total = carrito.reduce((total,producto) => total + producto.precio,0)
        alert(`Gracias por tu compra. El total es $${total}`)

        setCarrito([])
    }

    return (
        <div className="todop">
            <h1>Componentes al por mayor!</h1>
        <div>
        <h2>Productos disponibles:</h2>

        <div className="productoz">
        {productosDemo.map((producto) => (
            <Producto
            key = {producto.id}
            producto = {producto}
            agregarAlCarrito = {agregarAlCarrito}
            />))}
            </div>

        </div>
        <Carrito className="carrote" carrito = {carrito} eliminarDelCarrito = {eliminarDelCarrito} finalizarCompra = {finalizarCompra}/>
        </div>
    )
}
export default App