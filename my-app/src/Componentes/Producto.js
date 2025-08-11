import React0 from "react";

const Producto = ({producto,agregarAlCarrito}) => (
    <div>
        <h3>{producto.nombre}</h3>
        <p>${producto.precio}</p>
        <button onClick={() => agregarAlCarrito(producto)}>Agregar al carrito</button>
    </div>
)

export default Producto;