import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import Spinner from '../Spinner'
import { Outlet } from "react-router-dom";
import axios from "axios";

export default function AdminRoute() {
  const [ok, setOk] = useState(false);
  const [auth, setAuth] = useAuth();

  useEffect(() => {
    const authCheck = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/v1/auth/admin-auth');
        
        if (res.data.ok) {
          setOk(true);
        } else {
          setOk(false);
        }
      } catch (error) {
        // Handle any errors that occur during the request
        console.error("Error checking admin authentication:", error);
        setOk(false); // Set 'ok' to false in case of an error
      }
    };

    if (auth?.token) {
      authCheck();
    }
  }, [auth?.token]);

  return ok ? <Outlet /> : <Spinner path="" />;
}
