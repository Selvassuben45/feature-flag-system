function FeatureCards({ title, value }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm">
        <div className="card-body">
          <h6 className="text-muted">{title}</h6>

          <h2 className="fw-bold">{value}</h2>
        </div>
      </div>
    </div>
  );
}

export default FeatureCards;
