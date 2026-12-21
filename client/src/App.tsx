import { useState, useEffect } from "react";
import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;
export default function App() {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await axios.get(`${apiUrl}/api/health`, {
          withCredentials: true,
        });
        const status = response.data.status;
        setResult(status);
      } catch (error) {
        console.error("Health check failed:", error);
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error");
        }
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
    return <h1>Error: {error}</h1>;
  }
  return <h1>{result}</h1>;
}
