import React, { useState, useEffect } from "react";
import GenerateTest from "../generate-test-case/GenerateTest";
import GenerateTestData from "../test-data/GenerateTestData";
import ExecuteCase from "../execute/ExecuteCase";
import Results from "../result/Results";

const Main = ({ selectedEl, type }) => {
    const [contentTitle, setContentTitle] = useState("Select a URL or Test Scenario");
    const [contentSubtitle, setContentSubtitle] = useState("No selection");
    const [targetUrl, setTargetUrl] = useState("");
    const [acceptanceCriteria, setAcceptanceCritera] = useState("");
    const [activeTab, setActiveTab] = useState("generateTests");
    const [showTabs, setShowTabs] = useState(false);
    const [testCases, setTestCases] = useState([]);
    const [dataMethod, setDataMethod] = useState("AUTO");
    const [testPriority, setTestPriority] = useState("ALL");
    const [browser, setBrowser] = useState("CHROME");
    const [mode, setMode] = useState("HEADLESS");
    const [generatedData, setGeneratedData] = useState({});

    // Replaces initPage and handles the side effect of `selectedEl` changing
    useEffect(() => {
        if (selectedEl && selectedEl !== "") {
            const titleText = selectedEl.name;
            const projectName = selectedEl.name || "Project";

            setContentTitle(titleText);
            setContentSubtitle(`${projectName} Project`);
            setTargetUrl(titleText);
            setShowTabs(true);
            setActiveTab("generateTests");
            refreshTestSuiteFromGenerated();
        } else {
            // Reset state when nothing is selected
            setContentTitle("Select a URL or Test Scenario");
            setContentSubtitle("No selection");
            setTargetUrl("");
            setShowTabs(false);
            setTestCases([]);
        }
    }, [selectedEl]);

    const refreshTestSuiteFromGenerated = () => {
        // This part still relies on the DOM. In a real-world scenario, 
        // the "generated tests" would likely be managed in a parent component's state
        // and passed down as a prop, or managed by a global state library.
        // For this example, we will simulate fetching the data.
        const generatedNodes = document.querySelectorAll(
            "#generatedTestCasesList .test-result-content h5"
        );
        if (generatedNodes.length) {
            setTestCases(
                Array.from(generatedNodes).map((h) => ({
                    name: h.textContent,
                    checked: true,
                }))
            );
        } else {
            // Fallback demo tests
            setTestCases(
                ["User Registration Test", "Login Authentication Test", "Shopping Cart Operations"].map(
                    (name) => ({
                        name,
                        checked: true,
                    })
                )
            );
        }
    };

    const handleCheckboxChange = (index) => {
        setTestCases((prevTests) =>
            prevTests.map((test, i) =>
                i === index ? { ...test, checked: !test.checked } : test
            )
        );
    };


    const handleGeneratedData = (data) => {
        setGeneratedData(data);
    }

    const renderTab = () => {
        // This is a common pattern for rendering content based on the active tab
        // You would replace the placeholder content with the actual components for each tab
        switch (activeTab) {
            case "generateTests":
                return (
                    <GenerateTest
                        handlCriteriaChange={setAcceptanceCritera}
                        priorityChangeHandler={setTestPriority}
                        testPriority={testPriority}
                        targetUrl={targetUrl}
                        acceptanceCriteria={acceptanceCriteria} 
                        handleGeneratedData={handleGeneratedData}/>
                );
            case "generateData":
                return (
                    <GenerateTestData
                        dataMethod={dataMethod}
                        setDataMethod={setDataMethod} 
                        testData={generatedData.testData}/>
                );
            case "executeTest":
                return (<ExecuteCase 
                    handleCheckboxChange={handleCheckboxChange} 
                    setMode={setMode} 
                    mode={mode}
                    setBrowser={setBrowser}
                    browser={browser} 
                    testCases={testCases}
                    />);
            case "results":
                return (<Results/>);
            default:
                return null;
        }
    };

    const tabs = [
        { id: "generateTests", icon: "fas fa-magic", label: "Generate Test Cases" },
        { id: "generateData", icon: "fas fa-database", label: "Generate Test Data" },
        { id: "executeTest", icon: "fas fa-play", label: "Execute Test" },
        { id: "results", icon: "fas fa-chart-bar", label: "Results" },
    ];

    return (
        <div className="right-pane">
            <div className="content-header">
                <div className="content-title">{contentTitle}</div>
                <div className="content-subtitle">{contentSubtitle}</div>
            </div>

            {showTabs ? (
                <div className="tabs-container" id="tabsContainer">
                    <div className="tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`tab ${activeTab === tab.id ? "active" : ""}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <i className={tab.icon}></i> {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="empty-state">
                    <i className="fas fa-mouse-pointer"></i>
                    <h3>Select a URL or Test Scenario</h3>
                    <p>
                        Choose a URL or test scenario from the project tree to configure test cases, generate
                        data, execute tests and view results. Right-click on a project to add new URL or test
                        scenario.
                    </p>
                </div>
            )}

            {showTabs && renderTab()}

            <div className="status-bar">
                <div className="status-item passed">
                    <i className="fas fa-check-circle"></i> <span id="statusPassed">0 Passed</span>
                </div>
                <div className="status-item failed">
                    <i className="fas fa-times-circle"></i> <span id="statusFailed">0 Failed</span>
                </div>
                <div className="status-item pending">
                    <i className="fas fa-clock"></i> <span id="statusDuration">Duration: 0.0m</span>
                </div>
                <div className="status-item" style={{ marginLeft: "auto", color: "#6c757d" }}>
                    <i className="fas fa-server"></i> <span>Ready</span>
                </div>
            </div>
        </div>
    );
};

export default Main;