import axios from "axios";

const API = "https://fakestoreapi.com/products";

export function getProducts() {
  return axios.get(API);
}

export function getProduct(id) {
  return axios.get(API + "/" + id);
}

export function createProduct(data) {
  return axios.post(API, data);
}

export function updateProduct(id, data) {
  return axios.put(API + "/" + id, data);
}

export function deleteProduct(id) {
  return axios.delete(API + "/" + id);
}
