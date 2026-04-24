import React, { useEffect, useState } from "react";
import ProductoForm from "./components/ProductoForm";
import ProductoList from "./components/ProductoList";
import "./App.css";

import {
  getProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "./services/productoService";

function App() {
  const [productos, setProductos] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const cargarProductos = async () => {
    const res = await getProductos();
    setProductos(res.data);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const guardarProducto = async (producto) => {
    if (producto.id) {
      await actualizarProducto(producto.id, producto);
    } else {
      await crearProducto(producto);
    }
    cargarProductos();
    setProductoSeleccionado(null);
  };

  const editarProducto = (producto) => {
    setProductoSeleccionado(producto);
  };

  const borrarProducto = async (id) => {
    await eliminarProducto(id);
    cargarProductos();
  };
  

  return (
  <div className="container">
    <h1>CRUD VETERINARIA</h1>

    <ProductoForm
      onSave={guardarProducto}
      productoSeleccionado={productoSeleccionado}
    />

    <ProductoList
      productos={productos}
      onEdit={editarProducto}
      onDelete={borrarProducto}
    />
  </div>
);

}

export default App;
