import React from "react";

const ProductoList = ({ productos, onEdit, onDelete }) => {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Tipo</th>      {/* ✅ antes: Precio */}
          <th>Edad</th>      {/* ✅ antes: Cantidad */}
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.nombre}</td>
            <td>{p.tipo}</td>      {/* ✅ antes: p.precio */}
            <td>{p.edad}</td>      {/* ✅ antes: p.cantidad */}
            <td>
              <button className="btn-edit" onClick={() => onEdit(p)}>Editar</button>
              <button className="btn-delete" onClick={() => onDelete(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductoList;