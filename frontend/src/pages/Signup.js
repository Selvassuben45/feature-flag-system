import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { getOrganizations } from "../services/organizationService";
import { signup } from "../services/authService";
import { validateSignup } from "../utils/validations";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
function Signup() {
  const navigate = useNavigate();

  const [organizations, setOrganizations] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    organizationId: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    organizationId: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  /*
  |--------------------------------------------------------------------------
  | Load Organizations
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    loadOrganizations();
  }, []);

  const loadOrganizations = async () => {
    try {
      const response = await getOrganizations();

      setOrganizations(response.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load organizations.",
      });
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Handle Change
  |--------------------------------------------------------------------------
  */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | Handle Submit
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateSignup(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      const payload = {
        organizationId: Number(formData.organizationId),

        name: formData.name.trim(),

        email: formData.email.trim().toLowerCase(),

        password: formData.password,
      };

      const response = await signup(payload);

      await Swal.fire({
        icon: "success",
        title: "Signup Successful",
        text: response.message,
      });

      navigate("/login");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: error.response?.data?.message || "Something went wrong.",
      });
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow">
            <div className="card-header text-center">
              <h3>Organization Admin Signup</h3>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit} noValidate>
                {/* Organization */}

                <div className="mb-3">
                  <label className="form-label">Organization</label>

                  <select
                    name="organizationId"
                    value={formData.organizationId}
                    onChange={handleChange}
                    className={`form-select ${
                      errors.organizationId ? "is-invalid" : ""
                    }`}
                  >
                    <option value="">Select Organization</option>

                    {organizations.map((organization) => (
                      <option key={organization.id} value={organization.id}>
                        {organization.name}
                      </option>
                    ))}
                  </select>

                  <div className="invalid-feedback">
                    {errors.organizationId}
                  </div>
                </div>

                {/* Name */}

                <div className="mb-3">
                  <label className="form-label">Name</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Enter your name"
                    className={`form-control ${
                      errors.name ? "is-invalid" : ""
                    }`}
                  />

                  <div className="invalid-feedback">{errors.name}</div>
                </div>

                {/* Email */}

                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="Enter your email"
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                  />

                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                {/* Password */}

                <div className="mb-3">
                  <label className="form-label">Password</label>
                      <div className="position-relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    placeholder="Enter password"
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                    }}
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </span>
                  </div>
                  <div className="invalid-feedback">{errors.password}</div>
                </div>

                {/* Confirm Password */}

                <div className="mb-4">
                  <label className="form-label">Confirm Password</label>
                    <div className="position-relative">

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    placeholder="Confirm password"
                    className={`form-control ${
                      errors.confirmPassword ? "is-invalid" : ""
                    }`}
                  />
                  <span
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                    }}
                  >
                    <FontAwesomeIcon
                      icon={showConfirmPassword ? faEyeSlash : faEye}
                    />
                  </span>
                  </div>
                  <div className="invalid-feedback">
                    {errors.confirmPassword}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Signup
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
