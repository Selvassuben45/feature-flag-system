function FeatureTable({ features, onEdit, onDelete }) {
  return (
    <div className="card shadow">
      <div className="card-body">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Feature Key</th>

              {/* <th>Description</th> */}

              <th>Status</th>

              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {features.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  No Features Found
                </td>
              </tr>
            ) : (
              features.map((feature) => (
                <tr key={feature.id}>
                  <td>{feature.feature_key}</td>

                  {/* <td>{feature.description}</td> */}

                  <td>
                    {feature.enabled ? (
                      <span className="badge bg-success">Enabled</span>
                    ) : (
                      <span className="badge bg-secondary">Disabled</span>
                    )}
                  </td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => onEdit(feature)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm m-2"
                      onClick={() => onDelete(feature.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FeatureTable;
