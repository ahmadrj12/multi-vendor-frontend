const API_BASE_URL = 'http://localhost:8000/api';

export const api = {
  // Testimonials
  getTestimonials: async () => {
    try {
      console.log('Fetching from:', `${API_BASE_URL}/testimonials`);
      const response = await fetch(`${API_BASE_URL}/testimonials`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log('Testimonials data:', data);
      return data;
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      return { success: false, data: [] };
    }
  },
  
  // Products
  getProducts: async () => {
    try {
      console.log('Fetching from:', `${API_BASE_URL}/products`);
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching products:', error);
      return { success: false, data: [] };
    }
  },
  
  // Categories
  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      return { success: false, data: [] };
    }
  },
  
  // Single Product
  getProduct: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching product:', error);
      return { success: false, data: null };
    }
  }
};