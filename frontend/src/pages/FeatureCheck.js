import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { getOrganizations } from "../services/organizationService";
import { checkFeature } from "../services/FeatureService";

function FeatureCheck() {
  const [organizations, setOrganizations] = useState([]);
  const [organizationName, setOrganizationName] = useState("");
  const [featureKey, setFeatureKey] = useState("");
  const [result, setResult] = useState(null);
const [message, setMessage] = useState("");
  useEffect(() => {
    loadOrganizations();
  }, []);

  const loadOrganizations = async () => {
    try {
      const response = await getOrganizations();

      setOrganizations(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCheckFeature = async () => {
    if (!organizationName) {
      Swal.fire({
        icon: "warning",
        title: "Validation",
        text: "Please select an organization.",
      });

      return;
    }

    if (!featureKey.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Validation",
        text: "Feature Key is required.",
      });

      return;
    }

    try {
      const response = await checkFeature({
        organizationName: organizationName,

        featureKey: featureKey.trim(),
      });

      setResult(response.data);
      setMessage(response.data.message);
    } catch (error) {
      setResult(null);
      setMessage(error.response?.data?.message || "Feature Key not found.");
      Swal.fire({
        icon: "error",

        title: "Error",

        text: error.response?.data?.message || "Feature Key not found.",
      });
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header">
              <h3 className="text-center">Feature Availability</h3>
            </div>

            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Organization</label>

                <select
                  className="form-select"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                >
                  <option value="">Select Organization</option>

                  {organizations.map((organization) => (
                    <option key={organization.id} value={organization.name}>
                      {organization.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Feature Key</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Feature Key"
                  value={featureKey}
                  onChange={(e) => setFeatureKey(e.target.value)}
                />
              </div>

              <button
                className="btn btn-primary w-100"
                onClick={handleCheckFeature}
              >
                Check Feature
              </button>

              {result && (
                <div
                  className={`alert mt-4 ${
                    result.enabled ? "alert-success" : "alert-danger"
                  }`}
                >
                  <h5>
                    {result.enabled
                      ? "Feature key is Enabled"
                      : "Feature key is Disabled"}
                  </h5>
                </div>
              )}

              {message && (
  <div className="alert alert-warning mt-3">
    <h5 className="mb-0"> {message}</h5>
  </div>
)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureCheck;
