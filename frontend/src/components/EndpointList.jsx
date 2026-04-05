export default function EndpointList({ endpoints }) {
  const getLatestLog = (logs) => {
    if (!logs || logs.length === 0) return null;
    return logs[0];
  };

  return (
    <div>
      <h2>Endpoints</h2>

      {endpoints.map((ep) => {
        const latest = getLatestLog(ep.logs);

        return (
          <div className="card" key={ep.id}>
            <div className="row">
              <h3>{ep.name}</h3>

              <span
                className={
                  latest?.success ? "status success" : "status fail"
                }
              >
                {latest ? (latest.success ? "UP" : "DOWN") : "No Data"}
              </span>
            </div>

            <p className="meta">
              <span className="method">{ep.method}</span>
              {ep.url}
            </p>

            <p className="meta">
              Expected: {ep.expected_status} | Interval: {ep.interval_seconds}s
            </p>

            {latest && (
              <p className="meta">
                Response: {latest.response_time} ms | Status:{" "}
                {latest.status_code ?? "Error"}
              </p>
            )}

            {/* Logs */}
            {ep.logs && ep.logs.length > 0 && (
              <div className="logs">
                <p className="log-title">Recent Logs:</p>

                {ep.logs.map((log) => (
                  <div
                    key={log.id}
                    className={`log-item ${
                      log.success ? "log-success" : "log-fail"
                    }`}
                  >
                    {log.status_code ?? "ERR"} • {log.response_time}ms
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}