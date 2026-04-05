import { useState } from "react";
import { createEndpoint } from "../services/api";

export default function CreateEndpointForm({ onCreated }) {
  const [form, setForm] = useState({
    project_id: 1,
    name: "",
    url: "",
    method: "",
    expected_status: "",
    headers: "",
    auth_type: "",
    auth_value: "",
    body: "",
    interval_seconds: 60,
    is_active: true,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: "" }); // clear error on change
  };

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const validate = () => {
    let newErrors = {};

    console.log("Validating form:", form);

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.url.trim()) {
      newErrors.url = "URL is required";
    } else if (!isValidUrl(form.url)) {
      newErrors.url = "Invalid URL format";
    }

    if (!form.method) {
      newErrors.method = "Method is required";
    }

    if (!form.expected_status) {
      newErrors.expected_status = "Expected status is required";
    }

    if (form.expected_status && isNaN(form.expected_status)) {
      newErrors.expected_status = "Must be a number";
    }

    if (form.interval_seconds < 10) {
      newErrors.interval_seconds = "Minimum interval is 10 seconds";
    }

    if (form.auth_type && !form.auth_value) {
      newErrors.auth_value = "Auth value required";
    }

    // JSON validation
    try {
      if (form.headers) JSON.parse(form.headers);
    } catch {
      newErrors.headers = "Invalid JSON";
    }

    try {
      if (form.body) JSON.parse(form.body);
    } catch {
      newErrors.body = "Invalid JSON";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    let payload = { ...form, project_id: 4 }; // override project_id for now

    payload.headers = payload.headers ? JSON.parse(payload.headers) : null;
    payload.body = payload.body ? JSON.parse(payload.body) : null;

    await createEndpoint(payload);

    setForm({
      ...form,
      name: "",
      url: "",
      headers: "",
      method: "",
      body: "",
      expected_status: "",
      auth_type: "",
      auth_value: ""
    });

    onCreated();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Add Endpoint</h2>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />
      {errors.name && <span className="error">{errors.name}</span>}

      <input
        placeholder="URL"
        value={form.url}
        onChange={(e) => handleChange("url", e.target.value)}
      />
      {errors.url && <span className="error">{errors.url}</span>}

      <select
        value={form.method}
        onChange={(e) => handleChange("method", e.target.value)}
      >
        <option value="">Select Method</option>
        <option>GET</option>
        <option>POST</option>
        <option>PUT</option>
        <option>PATCH</option>
        <option>DELETE</option>
      </select>
      {errors.method && <span className="error">{errors.method}</span>}

      <input
        type="number"
        placeholder="Expected Status eg. 200, 404, etc."
        value={form.expected_status}
        onChange={(e) => handleChange("expected_status", e.target.value)}
      />
      {errors.expected_status && (
        <span className="error">{errors.expected_status}</span>
      )}

      <textarea
        placeholder="Headers (JSON)"
        value={form.headers}
        onChange={(e) => handleChange("headers", e.target.value)}
      />
      {errors.headers && <span className="error">{errors.headers}</span>}

      <select
        value={form.auth_type}
        onChange={(e) => handleChange("auth_type", e.target.value)}
      >
        <option value="">No Auth</option>
        <option value="bearer">Bearer</option>
        <option value="basic">Basic</option>
      </select>

      {form.auth_type && (
        <>
          <input
            placeholder="Auth Value"
            value={form.auth_value}
            onChange={(e) => handleChange("auth_value", e.target.value)}
          />
          {errors.auth_value && (
            <span className="error">{errors.auth_value}</span>
          )}
        </>
      )}

      <textarea
        placeholder="Body (JSON)"
        value={form.body}
        onChange={(e) => handleChange("body", e.target.value)}
      />
      {errors.body && <span className="error">{errors.body}</span>}

      <input
        type="number"
        placeholder="Interval (seconds)"
        value={form.interval_seconds}
        onChange={(e) =>
          handleChange("interval_seconds", Number(e.target.value))
        }
      />
      {errors.interval_seconds && (
        <span className="error">{errors.interval_seconds}</span>
      )}

      <label>
        Active
        <input id="checkbox"
          type="checkbox"
          checked={form.is_active}
          onChange={(e) => handleChange("is_active", e.target.checked)}
        />
      </label>
      <br />
      <button type="submit">Create Endpoint</button>
    </form>
  );
}