function OrganizationTable({ organizations }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>

              <th>Name</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {organizations.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No organizations found.
                </td>
              </tr>
            ) : (
              organizations.map((organization) => (
                <tr key={organization.id}>
                  <td>{organization.id}</td>

                  <td>{organization.name}</td>

                  <td>Delete</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrganizationTable;
