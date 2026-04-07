import { useEffect, useState } from "react";
import { getEndpoints } from "../services/api";
import EndpointList from "../components/EndpointList";
import CreateEndpointForm from "../components/CreateEndpointForm";

export default function Dashboard() {
  const [endpoints, setEndpoints] = useState([]);
  const projectId = 4; // static for now

  useEffect(() => {
    loadEndpoints();

    const interval = setInterval(() => {
      loadEndpoints();
    }, 60000); // every 60 sec

    return () => clearInterval(interval);
  }, []);

  const loadEndpoints = async () => {
    const data = await getEndpoints(projectId);
    setEndpoints(data.data || []);
  };

  useEffect(() => {
    loadEndpoints();
  }, []);

  return (
    <div className="container">
      <h1 className="title">API Monitor</h1>

      <div className="grid">
        <div className="left">
          <CreateEndpointForm onCreated={loadEndpoints} />
        </div>

        <div className="right">
          <EndpointList endpoints={endpoints} />
        </div>
      </div>
    </div>
  );
}