import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { createFeature } from "../../services/FeatureService";
import { updateFeature } from "../../services/FeatureService";
function FeatureForm({ show, onClose, onSuccess, feature }) {
  const [featureKey, setFeatureKey] = useState("");
  const [enabled, setEnabled] = useState(true);
  const [errors, setErrors] = useState({});
  const isEdit = feature !== null;
  useEffect(() => {
    if (!show) {
      resetForm();
    }
  }, [show]);
  useEffect(() => {
    if (feature) {
      setFeatureKey(feature.feature_key);
      setEnabled(feature.enabled);
    }
  }, [feature]);
  const resetForm = () => {
    setFeatureKey("");
    setEnabled(true);
    setErrors({});
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  const validate = () => {
    const validationErrors = {};

    if (!featureKey.trim()) {
      validationErrors.featureKey = "Feature Key is required.";
    } else if (featureKey.trim().length < 3) {
      validationErrors.featureKey =
        "Feature Key must be at least 3 characters.";
    }
    // else if (!/^[A-Z0-9_]+$/.test(featureKey.trim())) {
    //   validationErrors.featureKey =
    //     "Only uppercase letters, numbers and underscores are allowed.";
    // }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  // const handleSubmit = async () => {
  //   if (!validate()) {
  //     return;
  //   }

  //   try {
  //     await createFeature({
  //       featureKey: featureKey.trim(),

  //       enabled,
  //     });

  //     Swal.fire({
  //       icon: "success",

  //       title: "Success",

  //       text: "Feature created successfully.",

  //       timer: 1500,

  //       showConfirmButton: false,
  //     });

  //     resetForm();

  //     onClose();

  //     if (onSuccess) {
  //       onSuccess();
  //     }
  //   } catch (error) {
  //     Swal.fire({
  //       icon: "error",

  //       title: "Error",

  //       text: error.response?.data?.message || "Unable to create feature.",
  //     });
  //   }
  // };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      const payload = {
        featureKey: featureKey.trim(),

        enabled,
      };

      if (isEdit) {
        await updateFeature(feature.id, payload);

        Swal.fire({
          icon: "success",

          title: "Updated",

          text: "Feature updated successfully.",

          timer: 1500,

          showConfirmButton: false,
        });
      } else {
        await createFeature(payload);

        Swal.fire({
          icon: "success",

          title: "Created",

          text: "Feature created successfully.",

          timer: 1500,

          showConfirmButton: false,
        });
      }

      resetForm();

      onClose();

      onSuccess();
    } catch (error) {
      Swal.fire({
        icon: "error",

        title: "Error",

        text: error.response?.data?.message || "Something went wrong.",
      });
    }
  };
  if (!show) {
    return null;
  }

  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">  {isEdit ? "Edit Feature" : "Create Feature"}
</h5>

            <button
              type="button"
              className="btn-close"
              onClick={handleCancel}
            ></button>
          </div>

          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Feature Key</label>

              <input
                type="text"
                className={`form-control ${
                  errors.featureKey ? "is-invalid" : ""
                }`}
                placeholder="Example: NEW_DASHBOARD"
                value={featureKey}
                onChange={(e) => setFeatureKey(e.target.value.toUpperCase())}
              />

              {errors.featureKey && (
                <div className="invalid-feedback">{errors.featureKey}</div>
              )}
            </div>

            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
              />

              <label className="form-check-label">
                {enabled ? "Enabled" : "Disabled"}
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>

            <button className="btn btn-primary" onClick={handleSubmit}>
  {isEdit ? "Update Feature" : "Create Feature"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureForm;
