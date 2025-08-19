import React, { useState } from "react";
import './app.css';
import TopBar from "./layout/TopBar";
import SideBar from "./layout/Sidebar";
import Main from "./layout/Main";

function App(props) {

    const [selecteElement, setSelectedElement] = useState(undefined);
    const [selectedType, setSeletedType] = useState('');
    
    function selectItem(element, type) {
        setSelectedElement(element);
        setSeletedType(type);
    }

    return(
        <div className="app-container">
            <TopBar/>
            <SideBar selectNavItem = {selectItem}/>
            {selecteElement && 
            <Main 
            selectedEl = {selecteElement} 
            type={selectedType} />}
        </div>
    )
}

export default App;