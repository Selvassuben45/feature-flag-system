import { useEffect, useState } from "react";
import { createOrganization } from "../../services/organizationService";
import Swal from "sweetalert2";
function OrganizationForm({ show, onClose, onSuccess }) {
  const [organizationName, setOrganizationName] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  // Reset whenever modal closes
  useEffect(() => {
    if (!show) {
      setOrganizationName("");
    }
  }, [show]);

  if (!show) {
    return null;
  }
  const validate = () => {
    const newErrors = {};

    if (!organizationName.trim()) {
      newErrors.organizationName = "Organization name is required.";
    } else if (organizationName.trim().length < 3) {
      newErrors.organizationName =
        "Organization name must be at least 3 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const handleCreate = async () => {
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: organizationName.trim(),
      };

      const response = await createOrganization(payload);

      await Swal.fire({
        icon: "success",
        title: "Success",
        text: response.message,
      });

      resetForm();

      onClose();

      onSuccess();
    } catch (error) {
      Swal.fire({
        icon: "error",

        title: "Failed",

        text: error.response?.data?.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };
  const resetForm = () => {
    setOrganizationName("");
    setErrors({});
  };
  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return (
    <>
      <div className="modal fade show" style={{ display: "block" }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Create Organization</h5>

              <button
                type="button"
                className="btn-close"
                onClick={handleCancel}
              ></button>
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Organization Name</label>

                <input
                  type="text"
                  className={`form-control ${
                    errors.organizationName ? "is-invalid" : ""
                  }`}
                  value={organizationName}
                  onChange={(event) => setOrganizationName(event.target.value)}
                />

                {errors.organizationName && (
                  <div className="invalid-feedback">
                    {errors.organizationName}
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>

              <button
                className="btn btn-primary"
                onClick={handleCreate}
                disabled={loading}
              >
                {loading ? "Creating..." : "Create"}{" "}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}

      <div className="modal-backdrop fade show"></div>
    </>
  );
}

export default OrganizationForm;
