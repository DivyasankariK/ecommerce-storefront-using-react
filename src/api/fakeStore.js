
const API_URL = 'https://fakestoreapi.com';

export async function getAllProducts() {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  return await response.json();
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/products/categories`);

  if (!response.ok) {
    throw new Error('Failed to load categories');
  }

  return await response.json();
}

export async function getProductById(id) {
  const response = await fetch(`${API_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error('Failed to load product');
  }

  return await response.json();
}
