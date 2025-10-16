import React, { useState, useEffect } from 'react';
import { 
  FolderOpen, 
  Plus, 
  Users, 
  Calendar, 
  BarChart3, 
  Settings,
  ChevronDown,
  ChevronRight,
  Edit2,
  Trash2,
  Eye,
  Share2,
  X,
  CheckCircle,
  Target,
  AlertCircle,
  Clock
} from 'lucide-react';

const ProjectManagement = ({ tasks, onProjectCreate, onProjectUpdate, onProjectDelete }) => {
  const [projects, setProjects] = useState([]);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // list, gantt, kanban, calendar
  const [expandedProjects, setExpandedProjects] = useState(new Set());

  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    color: '#3b82f6',
    startDate: '',
    endDate: '',
    status: 'planning', // planning, active, on-hold, completed, cancelled
    priority: 'medium',
    team: [],
    tags: []
  });

  const projectStatuses = [
    { value: 'planning', label: 'Planning', color: '#6b7280' },
    { value: 'active', label: 'Active', color: '#3b82f6' },
    { value: 'on-hold', label: 'On Hold', color: '#f59e0b' },
    { value: 'completed', label: 'Completed', color: '#10b981' },
    { value: 'cancelled', label: 'Cancelled', color: '#ef4444' }
  ];

  const projectColors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
  ];

  const handleCreateProject = () => {
    if (newProject.name.trim()) {
      const project = {
        id: Date.now().toString(),
        ...newProject,
        createdAt: new Date().toISOString(),
        tasks: [],
        progress: 0
      };
      
      setProjects([...projects, project]);
      onProjectCreate?.(project);
      setNewProject({
        name: '',
        description: '',
        color: '#3b82f6',
        startDate: '',
        endDate: '',
        status: 'planning',
        priority: 'medium',
        team: [],
        tags: []
      });
      setShowProjectForm(false);
    }
  };

  const handleUpdateProject = (projectId, updates) => {
    const updatedProjects = projects.map(project =>
      project.id === projectId ? { ...project, ...updates } : project
    );
    setProjects(updatedProjects);
    onProjectUpdate?.(projectId, updates);
  };

  const handleDeleteProject = (projectId) => {
    setProjects(projects.filter(project => project.id !== projectId));
    onProjectDelete?.(projectId);
  };

  const toggleProjectExpansion = (projectId) => {
    const newExpanded = new Set(expandedProjects);
    if (newExpanded.has(projectId)) {
      newExpanded.delete(projectId);
    } else {
      newExpanded.add(projectId);
    }
    setExpandedProjects(newExpanded);
  };

  const getProjectProgress = (project) => {
    if (!project.tasks || project.tasks.length === 0) return 0;
    const completedTasks = project.tasks.filter(task => task.completed).length;
    return Math.round((completedTasks / project.tasks.length) * 100);
  };

  const getProjectTasks = (projectId) => {
    return tasks.filter(task => task.projectId === projectId);
  };

  const getProjectStats = (project) => {
    const projectTasks = getProjectTasks(project.id);
    const completed = projectTasks.filter(task => task.completed).length;
    const overdue = projectTasks.filter(task => 
      task.dueDate && new Date(task.dueDate) < new Date() && !task.completed
    ).length;
    const highPriority = projectTasks.filter(task => task.priority === 'high').length;
    
    return { total: projectTasks.length, completed, overdue, highPriority };
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    return new Date(dateString).toLocaleDateString();
  };

  const getDaysRemaining = (endDate) => {
    if (!endDate) return null;
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="project-management">
      <div className="project-header">
        <div className="header-left">
          <div className="header-icon">
            <FolderOpen size={32} />
            <div className="icon-glow"></div>
          </div>
          <div className="header-content">
            <h3>Project Management</h3>
            <p>Organize tasks into projects and track progress</p>
            <div className="header-stats">
              <div className="stat-item">
                <span className="stat-number">{projects.length}</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{projects.filter(p => p.status === 'active').length}</span>
                <span className="stat-label">Active</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{projects.filter(p => p.status === 'completed').length}</span>
                <span className="stat-label">Completed</span>
              </div>
            </div>
          </div>
        </div>
        <div className="header-right">
          <div className="view-controls">
            <button
              onClick={() => setViewMode('list')}
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              title="List View"
            >
              <BarChart3 size={16} />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode('gantt')}
              className={`view-btn ${viewMode === 'gantt' ? 'active' : ''}`}
              title="Gantt Chart"
            >
              <Calendar size={16} />
              <span>Gantt</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`view-btn ${viewMode === 'kanban' ? 'active' : ''}`}
              title="Kanban Board"
            >
              <FolderOpen size={16} />
              <span>Kanban</span>
            </button>
          </div>
          <button
            onClick={() => setShowProjectForm(!showProjectForm)}
            className="create-project-btn"
          >
            <Plus size={16} />
            <span>New Project</span>
            <div className="btn-glow"></div>
          </button>
        </div>
      </div>

      {showProjectForm && (
        <div className="project-form">
          <div className="form-header">
            <div className="form-icon">
              <Plus size={24} />
            </div>
            <div className="form-title">
              <h4>Create New Project</h4>
              <p>Set up a new project to organize your tasks</p>
            </div>
            <button 
              onClick={() => setShowProjectForm(false)} 
              className="close-form-btn"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="form-content">
            <div className="form-section">
              <h5>Basic Information</h5>
              <div className="form-grid">
                <div className="form-group">
                  <label>Project Name *</label>
                  <input
                    type="text"
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    placeholder="Enter project name"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={newProject.priority}
                    onChange={(e) => setNewProject({...newProject, priority: e.target.value})}
                    className="form-select"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                    className="form-select"
                  >
                    {projectStatuses.map(status => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h5>Project Color</h5>
              <div className="color-picker">
                {projectColors.map(color => (
                  <button
                    key={color}
                    className={`color-option ${newProject.color === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setNewProject({...newProject, color})}
                    title={`Select ${color}`}
                  >
                    {newProject.color === color && <CheckCircle size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-section">
              <h5>Timeline</h5>
              <div className="form-grid">
                <div className="form-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    value={newProject.endDate}
                    onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h5>Description</h5>
              <div className="form-group">
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  placeholder="Describe your project goals and requirements..."
                  rows={4}
                  className="form-textarea"
                />
              </div>
            </div>
          </div>
          
          <div className="form-actions">
            <button onClick={() => setShowProjectForm(false)} className="cancel-btn">
              <X size={16} />
              Cancel
            </button>
            <button onClick={handleCreateProject} className="save-btn">
              <Plus size={16} />
              Create Project
            </button>
          </div>
        </div>
      )}

      <div className="projects-list">
        {projects.length === 0 ? (
          <div className="empty-projects">
            <div className="empty-icon-container">
              <FolderOpen size={64} className="empty-icon" />
              <div className="empty-glow"></div>
            </div>
            <h4>No projects yet</h4>
            <p>Create your first project to get started organizing your tasks</p>
            <button 
              onClick={() => setShowProjectForm(true)}
              className="create-first-project-btn"
            >
              <Plus size={20} />
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map(project => {
              const stats = getProjectStats(project);
              const progress = getProjectProgress(project);
              const daysRemaining = getDaysRemaining(project.endDate);
              const isExpanded = expandedProjects.has(project.id);
              
              return (
                <div key={project.id} className="project-card">
                  <div className="project-card-header">
                    <div className="project-color-bar" style={{ backgroundColor: project.color }}></div>
                    <div className="project-main-info">
                      <div className="project-title-section">
                        <h4 className="project-title">{project.name}</h4>
                        <div className="project-badges">
                          <span className={`status-badge ${project.status}`}>
                            {projectStatuses.find(s => s.value === project.status)?.label}
                          </span>
                          <span className={`priority-badge ${project.priority}`}>
                            {project.priority}
                          </span>
                        </div>
                      </div>
                      <p className="project-description">{project.description || 'No description provided'}</p>
                      
                      {daysRemaining !== null && (
                        <div className={`timeline-info ${daysRemaining < 0 ? 'overdue' : daysRemaining === 0 ? 'due-today' : ''}`}>
                          <Clock size={14} />
                          <span>
                            {daysRemaining < 0 ? `${Math.abs(daysRemaining)} days overdue` : 
                             daysRemaining === 0 ? 'Due today' : `${daysRemaining} days left`}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="project-actions">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="action-btn view"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleUpdateProject(project.id, { status: 'active' })}
                        className="action-btn edit"
                        title="Edit Project"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="action-btn delete"
                        title="Delete Project"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="project-stats-section">
                    <div className="progress-section">
                      <div className="progress-header">
                        <span className="progress-label">Progress</span>
                        <span className="progress-percentage">{progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ 
                            width: `${progress}%`, 
                            backgroundColor: project.color,
                            boxShadow: `0 0 10px ${project.color}40`
                          }}
                        />
                      </div>
                    </div>
                    
                    <div className="stats-grid">
                      <div className="stat-item">
                        <div className="stat-icon">
                          <Target size={16} />
                        </div>
                        <div className="stat-content">
                          <span className="stat-value">{stats.total}</span>
                          <span className="stat-label">Total Tasks</span>
                        </div>
                      </div>
                      <div className="stat-item">
                        <div className="stat-icon">
                          <CheckCircle size={16} />
                        </div>
                        <div className="stat-content">
                          <span className="stat-value">{stats.completed}</span>
                          <span className="stat-label">Completed</span>
                        </div>
                      </div>
                      <div className="stat-item">
                        <div className="stat-icon">
                          <AlertCircle size={16} />
                        </div>
                        <div className="stat-content">
                          <span className="stat-value">{stats.overdue}</span>
                          <span className="stat-label">Overdue</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="project-details-expanded">
                      <div className="progress-section">
                        <div className="progress-header">
                          <span>Progress</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${progress}%`, backgroundColor: project.color }}
                          />
                        </div>
                      </div>

                      <div className="project-tasks">
                        <h5>Tasks ({stats.total})</h5>
                        {getProjectTasks(project.id).length === 0 ? (
                          <p className="no-tasks">No tasks assigned to this project</p>
                        ) : (
                          <div className="task-list-mini">
                            {getProjectTasks(project.id).slice(0, 5).map(task => (
                              <div key={task.id} className="task-item-mini">
                                <div className="task-checkbox">
                                  <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => {/* Handle task toggle */}}
                                  />
                                </div>
                                <div className="task-content">
                                  <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                                    {task.text}
                                  </span>
                                  <div className="task-meta">
                                    {task.priority && (
                                      <span className={`priority ${task.priority}`}>
                                        {task.priority}
                                      </span>
                                    )}
                                    {task.dueDate && (
                                      <span className="due-date">
                                        {formatDate(task.dueDate)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                            {getProjectTasks(project.id).length > 5 && (
                              <p className="more-tasks">
                                +{getProjectTasks(project.id).length - 5} more tasks
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
        )}
        </div>
      </div>
    </div>
  );
};

export default ProjectManagement;
