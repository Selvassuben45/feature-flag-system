import { useEffect, useState } from "react";
import FeatureForm from "../components/feature/FeatureForm";
import FeatureTable from "../components/feature/FeatureTable";
import FeatureCards from "../components/feature/FeatureCards";
import { getFeatures } from "../services/FeatureService";
import { deleteFeature } from "../services/FeatureService";
import Swal from "sweetalert2";
function AdminDashboard() {
  const [showModal, setShowModal] = useState(false);
  const [features, setFeatures] = useState([]);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const loadFeatures = async () => {
    try {
      const response = await getFeatures();

      setFeatures(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    loadFeatures();
  }, []);

  const handleEdit = (feature) => {
    setSelectedFeature(feature);
    setShowModal(true);
  };
  const handleOpenModal = () => {
    setSelectedFeature(null);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedFeature(null);
    setShowModal(false);
  };
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Feature?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });
    if (!result.isConfirmed) {
      return;
    }
    try {
      await deleteFeature(id);
      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "Feature deleted successfully.",
        // timer: 1500,
        showConfirmButton: false,
      });

      loadFeatures();
    } catch (error) {
      Swal.fire({
        icon: "error",

        title: "Error",

        text: error.response?.data?.message || "Unable to delete feature.",
      });
    }
  };
  return (
    <div className="container mt-5">
      <h2>Organization Admin Dashboard</h2>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Feature Management</h2>

        <button className="btn btn-primary" onClick={handleOpenModal}>
          + Create Feature
        </button>
      </div>

      <div className="row">
        <FeatureCards title="Total Features" value={features.length} />
      </div>

      <FeatureTable
        features={features}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <FeatureForm
        show={showModal}
        onClose={handleCloseModal}
        onSuccess={loadFeatures}
        feature={selectedFeature}
      />
    </div>
  );
}

export default AdminDashboard;
