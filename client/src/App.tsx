import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const result = await axios.get("http://localhost:5000/api/health", {
          withCredentials: true,
        });
        const status = result.data.status;
        console.log(status);
        setResult(status);
      } catch (error) {
        console.error("Health check failed:", error);
        setError(error);
      } finally {
        setLoading(false); // 3. إيقاف التحميل سواء الطلب نجح أو فشل
      }
    };

    checkHealth();
  }, []);

  if (loading) {
    return <h1>Loading!</h1>;
  }
  if (error) {
    return <h1>error</h1>;
  }
  return <h1>{result}</h1>;
}
