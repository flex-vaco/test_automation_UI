import React from "react";

const TopBar = (props) => {

    return(
        <div className="header">
            <h1><i className="fas fa-robot"></i> Playwright MCP Test Framework</h1>
            <div className="header-actions">
                <button className="header-btn" id="runAllBtn"><i className="fas fa-play"></i> Run All</button>
                <button className="header-btn" id="exportBtn"><i className="fas fa-download"></i> Export</button>
                <button className="header-btn" id="settingsBtn"><i className="fas fa-cog"></i> Settings</button>
            </div>
        </div>
    )

}

export default TopBar;