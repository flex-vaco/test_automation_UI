import React, { useState } from "react";
import axios from 'axios';

const priorityOptions = [
  { name: 'All Prority', value: 'ALL' },
  { name: 'Critical Prority', value: 'Critical' },
  { name: 'High Prority', value: 'High' },
  { name: 'Medium Prority', value: 'Medium' }
];

const GenerateTest = (props) => {
  const {
    handlCriteriaChange,
    priorityChangeHandler,
    targetUrl,
    testPriority,
    acceptanceCriteria, 
    handleGeneratedData 
  } = props;

    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(false);

    const generateTestCases = async () => {
      if(!targetUrl) return alert("Please a Url or Scenario First.");
      const response = await axios.post('http://localhost:4000/api/generate-test', { url: targetUrl, story: acceptanceCriteria });
      handleGeneratedData(response.data);
      setTests(response.data.tests);
    }
  return (
    <div className="tab-content">
      <div className="form-section">
        <h4>Test Case Generation</h4>
        <div className="form-group">
          <label className="form-label">Target URL / Scenario</label>
          <input
            type="text"
            className="form-input"
            value={targetUrl}
            readOnly />
        </div>
        <div className="form-group">
          <label className="form-label">Acceptance Criteria</label>
          <textarea
            className="form-input form-textarea"
            placeholder="Enter acceptance criteria..."
            onChange={(e) => handlCriteriaChange(e.target.value)}
            name="acceptanceCriteria"
            value={acceptanceCriteria}
          ></textarea>
        </div>
        <div className="form-group">
          <label className="form-label">Test Priority</label>
          <select
            className="form-input"
            onChange={(e) => priorityChangeHandler(e.target.value)}
            value={testPriority}>
            {priorityOptions.map(option =>
              (<option key={option.value} value={option.value}>{option.name}</option>)
            )}
          </select>
        </div>
        <div className="btn-group">
          <button 
            className="btn btn-primary" 
            disabled={loading} 
            onClick={generateTestCases}
          >
            <i className="fas fa-magic"></i> Generate Test Cases
          </button>
          <button className="btn btn-secondary" onClick={() => alert("Preview Generated Tests")}>
            <i className="fas fa-eye"></i> Preview
          </button>
        </div>
        <div id="generatedTestCases" style={{ marginTop: '20px' }}>
          <h4>Generated Test Cases</h4>
          <div id="generatedTestCasesList">
            {tests && tests.map(test => (
              <div className="test-result-item" key={test.id}>
                <div class="test-result-icon" style={{color:"#007bff;"}}><i className="fas fa-list-check"></i></div>
                <div class="test-result-content"><h5>{test.name.length>60? test.name.slice(0,60)+'...' : test.name}</h5>
                  <p>Auto-generated test case #{test.id}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default GenerateTest;