import { useEffect, useState } from 'react'
import DataList from "./components/DataList";
import Loader from "./components/Loader";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        if (!response.ok) {
          throw new Error ("Failed to fetch data");
        }

        const result = await response.json();
        setData(result);
      }catch (err) {
       setError(err.message); 
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={{padding: "20px"}}>
      <h1>API Data Rendering</h1>

      {loading && <Loader />}
      {error && <p style={{color: "red"}}>{error}</p>}
      {!loading && !error && <DataList data={data} />}
    </div>
  );
}

export default App
