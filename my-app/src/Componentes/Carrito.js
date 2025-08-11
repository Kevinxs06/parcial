import React from "react";

const Carrito = ({carrito,eliminarDelCarrito, finalizarCompra}) => {
    const total = carrito.reduce((acu,product) => acu+product.precio,0)
    
    return (
        <div>
            <h2>Carrito de compras</h2>
            {carrito.length === 0 ? (
                <p>Tu carrito está vacío</p>
            ) : (
                <ul>
                    {carrito.map((producto,index) => (
                        <li key = {`${producto.id}-${index}`}>
                            {producto.nombre} - ${producto.precio}
                            <button onClick={() => eliminarDelCarrito(producto.id)}>Eliminar</button>
                        </li>
                    ))}
                </ul>
            )}
            <p>Total: ${total}</p>
            <button onClick={finalizarCompra}>Finalizar compra</button>
        </div>
    )
}

export default Carrito