import { useState, useEffect } from 'react'
import axios from 'axios';

export default function useCategory(){
    const [categories, setCategories] = useState([]);

    // Get all the categories
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/category/get-category"
      );
      if (data?.success) {
        setCategories(data?.category);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

    return categories;
}
