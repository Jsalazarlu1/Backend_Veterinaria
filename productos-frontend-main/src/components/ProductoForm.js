import React, { useState, useEffect } from "react";

const ProductoForm = ({ onSave, productoSeleccionado }) => {
  const [producto, setProducto] = useState({
    nombre: "",
    tipo: "",    // ✅ campo real de la DB
    edad: "",    // ✅ campo real de la DB
  });

  useEffect(() => {
    if (productoSeleccionado) {
      setProducto({
        id:     productoSeleccionado.id     ?? "",
        nombre: productoSeleccionado.nombre ?? "",
        tipo:   productoSeleccionado.tipo   ?? "",  // ✅ fix del warning
        edad:   productoSeleccionado.edad   ?? "",  // ✅ fix del warning
      });
    } else {
      setProducto({ nombre: "", tipo: "", edad: "" }); // ✅ limpia al cancelar
    }
  }, [productoSeleccionado]);

  const handleChange = (e) => {
    setProducto({ ...producto, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(producto);
    setProducto({ nombre: "", tipo: "", edad: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="nombre"
        placeholder="Nombre"
        value={producto.nombre}
        onChange={handleChange}
      />
      <input
        name="tipo"
        placeholder="Tipo"
        value={producto.tipo}
        onChange={handleChange}
      />
      <input
        name="edad"
        type="number"
        placeholder="Edad"
        value={producto.edad}
        onChange={handleChange}
      />
      <button type="submit">Guardar</button>
    </form>
  );
};

export default ProductoForm;