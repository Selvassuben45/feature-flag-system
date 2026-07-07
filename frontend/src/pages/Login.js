import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { adminLogin, superAdminLogin } from "../services/authService";
import Loader from "../components/common/Loader";
import { validateLogin } from "../utils/validations";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
function Login() {
  const navigate = useNavigate();

  /*
  |--------------------------------------------------------------------------
  | State
  |--------------------------------------------------------------------------
  */

  const [loginType, setLoginType] = useState("ADMIN");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  /*
  |--------------------------------------------------------------------------
  | Handle Input Change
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
  | Handle Login Type Change
  |--------------------------------------------------------------------------
  */

  const handleLoginType = (event) => {
    setLoginType(event.target.value);
  };

  /*
  |--------------------------------------------------------------------------
  | Handle Submit
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateLogin(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      return;
    }

    try {
      setLoading(true);
      const payload = {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      const response =
        loginType === "SUPER_ADMIN"
          ? await superAdminLogin(payload)
          : await adminLogin(payload);

      localStorage.setItem(
        "token",
        response.data.token,
        JSON.stringify(response.data.user),
      );

      localStorage.setItem("user", JSON.stringify(response.data.user));
      setLoading(false);

      await Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: response.message,
      });

      if (response.data.user.role === "SUPER_ADMIN") {
        navigate("/super-admin");
      } else {
        navigate("/admin");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.response?.data?.message || "Invalid email or password.",
      });
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}

      <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center">
              <h3>Feature Flag System</h3>

              <p className="mb-0">Login</p>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Login Type */}

                <div className="mb-3">
                  <label className="form-label">Login As</label>

                  <select
                    className="form-select"
                    value={loginType}
                    onChange={handleLoginType}
                  >
                    <option value="ADMIN">Organization Admin</option>

                    <option value="SUPER_ADMIN">Super Admin</option>
                  </select>
                </div>

                {/* Email */}

                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    type="email"
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />

                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                {/* Password */}

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <div className="position-relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`form-control ${
                        errors.password ? "is-invalid" : ""
                      }`}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        top: "50%",
                        right: "15px",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        color: "#6c757d",
                      }}
                    >
                      <FontAwesomeIcon
                        icon={showPassword ? faEyeSlash : faEye}
                      />
                    </span>
                  </div>
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                </div>

                {/* Login Button */}

                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>

              <div className="text-center mt-3">
                <p>
                  Don't have an account? <Link to="/signup">Signup</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default Login;
