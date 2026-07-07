// function StatisticsCard({ title, value }) {

//   return (

//     <div className="col-md-4 mb-3">

//       <div className="card shadow-sm">

//         <div className="card-body">

//           <h6 className="text-muted">
//             {title}
//           </h6>

//           <h2 className="fw-bold">
//             {value}
//           </h2>

//         </div>

//       </div>

//     </div>

//   );

// }

// export default StatisticsCard;
import { useEffect, useState } from "react";

import StatisticsCard from "../components/organization/Cards";
import OrganizationTable from "../components/organization/OrganizationTable";
import OrganizationForm from "../components/organization/OrganizationForm";

import { getOrganizations } from "../services/organizationService";

function SuperAdminDashboard() {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadOrganizations();
  }, []);
  const handleOpenModal = () => {
    console.log("Create Organization Button Clicked");

    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
  };
  const loadOrganizations = async () => {
    try {
      const response = await getOrganizations();

      setOrganizations(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h4 className="text-center mt-5">Loading...</h4>;
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Organizations</h2>

        <button className="btn btn-primary" onClick={handleOpenModal}>
          + Create Organization
        </button>

        <OrganizationForm />
      </div>

      <div className="row">
        <StatisticsCard
          title="Total Organizations"
          value={organizations.length}
        />
      </div>

      <OrganizationTable organizations={organizations} />

      <OrganizationForm
        show={showModal}
        onClose={handleCloseModal}
        onSuccess={loadOrganizations}
      />
    </div>
  );
}

export default SuperAdminDashboard;
