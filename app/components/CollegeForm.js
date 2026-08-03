"use client";

export default function CollegeForm({
  course,
  rank,
  state,
  fee,
  error,
  disabled,
  onCourseChange,
  onRankChange,
  onStateChange,
  onFeeChange,
  onSubmit,
}) {
  return (
    <div className="card shadow p-4">
      <div className="mb-3">
        <label className="form-label">Course</label>
        <select className="form-select" value={course} onChange={onCourseChange}>
          <option value="">Select Course</option>
          <option value="B.Tech">B.Tech</option>
          <option value="MBA">MBA</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Rank</label>
        <input
          type="number"
          className="form-control"
          value={rank}
          onChange={onRankChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">State</label>
        <select className="form-select" value={state} onChange={onStateChange}>
          <option value="Any">Any</option>
          <option value="Karnataka">Karnataka</option>
          <option value="Maharashtra">Maharashtra</option>
          <option value="Delhi NCR">Delhi NCR</option>
          <option value="Telangana">Telangana</option>
          <option value="West Bengal">West Bengal</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Annual Fee</label>
        <input
          type="number"
          className="form-control"
          value={fee}
          onChange={onFeeChange}
        />
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <button className="btn btn-primary" onClick={onSubmit} disabled={disabled}>
        Predict Colleges
      </button>
    </div>
  );
}
