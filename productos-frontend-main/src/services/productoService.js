import axios from "axios";

const API_URL = "http://localhost/veterinaria-api/productos.php";

export const getProductos = () => axios.get(API_URL);

export const crearProducto = (producto) =>
  axios.post(API_URL, producto);

export const actualizarProducto = (id, producto) =>  // ✅ agrega id como parámetro
  axios.put(API_URL, { ...producto, id });            // ✅ incluye el id en el body

export const eliminarProducto = (id) =>
  axios.delete(`${API_URL}?id=${id}`);