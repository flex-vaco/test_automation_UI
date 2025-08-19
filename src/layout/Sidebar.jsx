import React, { useState, useEffect } from "react";

const projectsData = [
  {
    id: 'ecommerce',
    name: 'E-commerce Demo',
    items: [
      { id: 'ecommerce-url-1', name: 'http://customeronecrm.com', icon: 'fas fa-globe', type: 'url' },
      { id: 'ecommerce-scenario-1', name: 'User Registration Flow', icon: 'fas fa-list-check', type: 'scenario' },
      { id: 'ecommerce-scenario-2', name: 'Shopping Cart Operations', icon: 'fas fa-list-check', type: 'scenario' },
    ],
  },
  {
    id: 'banking',
    name: 'Banking Portal',
    items: [
      { id: 'banking-url-1', name: 'https://banking.example.com', type: 'url' },
      { id: 'banking-scenario-1', name: 'Login Authentication', type: 'scenario' },
    ],
  },
  {
    id: 'crm',
    name: 'CRM Dashboard',
    items: [
      { id: 'crm-url-1', name: 'https://crm.company.com', icon: 'fas fa-globe', type: 'url' },
    ],
  },
];

const SideBar = ({ selectNavItem, refreshTestSuiteFromGenerated }) => {
  const [projects, setProjects] = useState(projectsData);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [contextMenu, setContextMenu] = useState({
    visible: false,
    x: 0,
    y: 0,
    target: null,
  });

  // This useEffect now runs once on component mount to select the first item
  useEffect(() => {
    // Find the first selectable item and set it as selected
    const firstItem = projects[0]?.items[0];
    if (firstItem) {
      setSelectedItemId(firstItem.id);
      selectNavItem(firstItem, firstItem.type);
    }
  }, []);

  const toggleNode = (projectId) => {
    setProjects(prevProjects =>
      prevProjects.map(project =>
        project.id === projectId ? { ...project, expanded: !project.expanded } : project
      )
    );
  };

  const selectItem = (item, type) => {
    setSelectedItemId(item.id);
    selectNavItem(item, type);
    refreshTestSuiteFromGenerated();
    // Removed `refreshTestSuiteFromGenerated()` because it's a direct DOM manipulation.
    // In a React-based application, this would be a function passed as a prop from a parent component.
  };
  
  const handleContextMenu = (e, targetItem) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.pageX,
      y: e.pageY,
      target: targetItem,
    });
  };
  
  // Hide context menu when clicking anywhere else
  useEffect(() => {
    const handleOutsideClick = () => {
      setContextMenu({ ...contextMenu, visible: false });
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [contextMenu]);

  // Placeholder functions for context menu actions
  const addProject = () => {
    alert("Add new project logic here");
  };

  return (
    <>
      <div className="left-pane">
        <div className="project-header">
          <h3>Projects</h3>
          <button className="add-project-btn" onClick={addProject}>
            <i className="fas fa-plus"></i> New
          </button>
        </div>

        <div className="tree-container">
          {projects.map((project) => (
            <div key={project.id} className="tree-node">
              <div
                className={`tree-item project ${project.expanded ? 'expanded' : ''}`}
                onClick={() => toggleNode(project.id)}
                onContextMenu={(e) => handleContextMenu(e, project)}
              >
                <div className="tree-expand">
                  <i className="fas fa-chevron-right" style={{ transform: project.expanded ? 'rotate(90deg)' : 'rotate(0deg)' }}></i>
                </div>
                <i className={`fas fa-folder tree-icon`}></i>
                {project.name}
              </div>
              
              {project.expanded && (
                <div className="tree-children expanded">
                  {project.items.map((item) => (
                    <div key={item.id} className="tree-node">
                      <div
                        className={`tree-item ${item.type} ${selectedItemId === item.id ? 'selected' : ''}`}
                        onClick={() => selectItem(item, item.type)}
                        onContextMenu={(e) => handleContextMenu(e, item)}
                      >
                        <i className={`${item.type == 'url' ? 'fas fa-globe' : 'fas fa-list-check'} tree-icon`}></i>
                        {item.name}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Context Menu Component (could be a separate component for reusability) */}
      {contextMenu.visible && (
        <div 
          className="context-menu" 
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          {/* Menu items based on contextMenu.target type (project or item) */}
          <div className="context-menu-item" onClick={() => alert(`Clicked on ${contextMenu.target?.name}`)}>
            <i className="fas fa-edit"></i> Edit
          </div>
          <div className="context-menu-item" onClick={() => alert(`Clicked on ${contextMenu.target?.name}`)}>
            <i className="fas fa-trash-alt"></i> Delete
          </div>
        </div>
      )}
    </>
  );
};

export default SideBar;