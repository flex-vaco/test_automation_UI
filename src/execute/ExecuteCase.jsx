import React from "react";

const browsers = [
  {name: 'Chromium (Recommended)', value: 'chromium'},
  {name: 'Firefox', value: 'firefox'},
  {name: 'WebKit', value: 'webkit'},
];

const modes = [
  {name: 'Headless', value: 'headless'},
  {name: 'Headed', value: 'headed'}
];

const ExecuteCase = ({browser, setBrowser, mode, setMode, handleCheckboxChange, testCases}) => {
  return (
    <div className="tab-content">
      <div className="form-section">
        <h4>Test Execution Configuration</h4>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div className="form-group">
            <label className="form-label">Browser</label>
            <select 
              className="form-input" 
              value={browser} 
              onChange={(e) => setBrowser(e.target.value)}
              >
              {browsers.map(option => 
                (<option key={option.value} value={option.value}>{option.name}</option>)
                )}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Mode</label>
            <select 
            className="form-input" 
            value={mode} 
            onChange={(e) => setMode(e.target.value)}
            >
              {modes.map(option => (<option key={option.value} value={option.value}>{option.name}</option>))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Parallel Runs</label>
            <input type="number" className="form-input" defaultValue="3" min="1" max="10" />
          </div>
          <div className="form-group">
            <label className="form-label">Timeout (s)</label>
            <input type="number" className="form-input" defaultValue="30" min="5" max="300" />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: "15px" }}>
          <label className="form-label">Select Tests</label>
          <div
            className="testSuiteBox"
            style={{
              background: "#f8f9fa",
              border: "1px solid #e9ecef",
              borderRadius: "6px",
              padding: "12px",
              maxHeight: "140px",
              overflow: "auto",
            }}
          >
            {testCases.map((test, index) => (
              <label key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <input
                  type="checkbox"
                  checked={test.checked}
                  onChange={() => handleCheckboxChange(index)}
                />
                <span>{test.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div id="progressContainer" style={{ display: 'none' }}>
          <div className="progress-bar">
            <div className="progress-fill" id="progressFill"></div>
          </div>
          <div className="progress-text" id="progressText">Initializing...</div>
        </div>

        <div className="btn-group">
          <button className="btn btn-success" onClick={() => alert("Execute Tests")}>
            <i className="fas fa-rocket"></i> Execute Tests
          </button>
          <button className="btn btn-secondary" disabled onClick={() => alert("Stop Tests")}>
            <i className="fas fa-stop"></i> Stop
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExecuteCase;