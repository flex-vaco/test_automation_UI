import React from "react";

const method = [
  {name: 'Auto-Generate from Test Cases', value: 'AUTO'},
  {name: 'Manual Data Entry', value: 'MANUAL'},
  {name: 'Upload CSV', value: 'CSV'},
  {name: 'API Source', value: 'API'},
  {name: 'Database', value: 'DATABASE'},
  
];

const GenerateTestData = ({dataMethod, setDataMethod, testData}) => {
  return (
    <div className="tab-content">
      <div className="form-section">
        <h4>Test Data Generation</h4>
        <div className="form-group">
          <label className="form-label">Method</label>
          <select
            className="form-input"
            value={dataMethod}
            onChange={(e) => setDataMethod(e.target.value)}
          >
            {method.map(option => (
              <option value={option.value}>{option.name}</option>
            ))}
          
          </select>
        </div>

        {dataMethod === "AUTO" && (
          <div id="autoDataSection">
            <div className="form-group">
              <label className="form-label">Number of Records</label>
              <input type="number" className="form-input" defaultValue="50" min="1" max="1000" />
            </div>
          </div>
        )}

        {dataMethod === "MANUAL" && (
          <div id="manualDataSection">
            <div className="form-group">
              <label className="form-label">Manual JSON Data</label>
              <textarea
                className="form-input form-textarea"
                placeholder='{"user": {"email": "a@b.com"}}'
                value={testData}
              ></textarea>
            </div>
          </div>
        )}

        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => alert("Generate Test Data")}>
            <i className="fas fa-random"></i> Generate Test Data
          </button>
          <button className="btn btn-secondary" onClick={() => alert("Preview Generated Data")}>
            <i className="fas fa-eye"></i> Preview
          </button>
        </div>
      </div>
    </div>
  );
}

export default GenerateTestData;