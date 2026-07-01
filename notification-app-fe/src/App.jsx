import { useEffect, useState } from "react";
import { getNotifications } from "./services/notificationService";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getNotifications(1, 10);
      setData(res.notifications);
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1>Notification App</h1>

      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.type}</h3>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}

export default App;