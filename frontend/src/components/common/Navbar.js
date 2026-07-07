// import { Link } from "react-router-dom";
// import { logout } from "../../services/authService";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// function Navbar() {
//   const navigate = useNavigate();

// const handleLogout = () => {

//     logout();

//     Swal.fire({
//         icon: "success",
//         title: "Logged Out",
//         text: "You have been logged out successfully.",
//         timer: 1500,
//         showConfirmButton: false
//     });

//     navigate("/login");

// };
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//       <div className="container">

//         <Link className="navbar-brand" to="/">
//           Feature Flag System
//         </Link>

//         <div className="collapse navbar-collapse show">

//           <ul className="navbar-nav me-auto">

//             <li className="nav-item">
//               <Link className="nav-link" to="/">
//                 Home
//               </Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/check-feature">
//                 Check Feature
//               </Link>
//             </li>

//           </ul>

//           <ul className="navbar-nav">

//              <li className="nav-item">
//               <Link className="nav-link" to="/signup">
//                 Signup
//               </Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/login">
//                 Login
//               </Link>
//             </li>

//           </ul>

//         </div>

//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { logout } from "../../services/authService";

function Navbar() {
  const navigate = useNavigate();

  // -------------------------
  // Get Logged-in User
  // -------------------------

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!user;
  // -------------------------
  // Logout
  // -------------------------

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout",
      text: "Are you sure you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Logout",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) {
      return;
    }

    logout();

    await Swal.fire({
      icon: "success",
      title: "Logged Out",
      text: "You have been logged out successfully.",
      timer: 1500,
      showConfirmButton: false,
    });

    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Feature Flag System
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Left Menu */}
          {!isLoggedIn && (
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/check-feature">
                  Check Feature
                </Link>
              </li>
            </ul>
          )}

          {/* Right Menu */}

          <ul className="navbar-nav ms-auto">
            {/* Not Logged In */}

            {!user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/signup">
                    Signup
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
              </>
            )}
            {user && (
              <>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to={user.role === "SUPER_ADMIN" ? "/super-admin" : "/admin"}
                  >
                    {user.role === "SUPER_ADMIN"
                      ? "Organizations"
                      : "Feature Management"}
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    className="nav-link btn btn-link text-white"
                    onClick={handleLogout}
                    style={{ textDecoration: "none" }}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
