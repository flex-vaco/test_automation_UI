import React from "react";

const Results = ({ }) => {
  return (
    <div className="tab-content">
      <div className="form-section">
        <h4>Test Results</h4>
        <div id="resultsList"></div>
        <div className="btn-group" style={{ marginTop: "15px" }}>
          <button className="btn btn-primary" onClick={() => alert("Export Report")}>
            <i className="fas fa-file-pdf"></i> Export Report
          </button>
          <button className="btn btn-secondary" onClick={() => alert("Share Results")}>
            <i className="fas fa-share"></i> Share
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;