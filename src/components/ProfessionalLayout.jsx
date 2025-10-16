import React, { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  ArrowDown, 
  Minimize2, 
  Maximize2, 
  X,
  MoreHorizontal,
  RefreshCw,
  Download,
  Share2,
  Filter,
  Grid,
  List,
  Settings
} from 'lucide-react';

const ProfessionalLayout = ({ 
  children, 
  title, 
  subtitle, 
  actions = [], 
  filters = [],
  viewMode = 'grid',
  onViewModeChange,
  onRefresh,
  onExport,
  onShare,
  breadcrumbs = [],
  stats = {},
  isLoading = false
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    }
  };

  const handleExport = () => {
    if (onExport) {
      onExport();
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare();
    }
  };

  return (
    <div className="professional-layout">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <div className="header-left">
            <div className="page-title-section">
              <h1 className="page-title">{title}</h1>
              {subtitle && <p className="page-subtitle">{subtitle}</p>}
            </div>
            
            {/* Breadcrumbs */}
            {breadcrumbs.length > 0 && (
              <nav className="breadcrumbs">
                {breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && <span className="breadcrumb-separator">/</span>}
                    <span className={`breadcrumb-item ${index === breadcrumbs.length - 1 ? 'active' : ''}`}>
                      {crumb}
                    </span>
                  </React.Fragment>
                ))}
              </nav>
            )}
          </div>

          <div className="header-right">
            {/* Stats */}
            {stats && Object.keys(stats).length > 0 && (
              <div className="header-stats">
                {Object.entries(stats).map(([key, value]) => (
                  <div key={key} className="stat-item">
                    <span className="stat-value">{value}</span>
                    <span className="stat-label">{key}</span>
                  </div>
                ))}
              </div>
            )}

            {/* View Controls */}
            <div className="view-controls">
              <div className="view-mode-toggle">
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => onViewModeChange && onViewModeChange('grid')}
                  title="Grid View"
                >
                  <Grid size={16} />
                </button>
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => onViewModeChange && onViewModeChange('list')}
                  title="List View"
                >
                  <List size={16} />
                </button>
              </div>

              {/* Filters */}
              {filters.length > 0 && (
                <button
                  className={`action-btn ${showFilters ? 'active' : ''}`}
                  onClick={() => setShowFilters(!showFilters)}
                  title="Filters"
                >
                  <Filter size={16} />
                  <span>Filters</span>
                  {filters.some(f => f.active) && <span className="filter-badge"></span>}
                </button>
              )}

              {/* Actions Menu */}
              <div className="actions-menu">
                <button
                  className="action-btn"
                  onClick={() => setShowActions(!showActions)}
                  title="More Actions"
                >
                  <MoreHorizontal size={16} />
                </button>
                
                {showActions && (
                  <div className="actions-dropdown">
                    <button className="dropdown-item" onClick={handleRefresh}>
                      <RefreshCw size={16} />
                      <span>Refresh</span>
                    </button>
                    <button className="dropdown-item" onClick={handleExport}>
                      <Download size={16} />
                      <span>Export</span>
                    </button>
                    <button className="dropdown-item" onClick={handleShare}>
                      <Share2 size={16} />
                      <span>Share</span>
                    </button>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item">
                      <Settings size={16} />
                      <span>Settings</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Fullscreen Toggle */}
              <button
                className="action-btn"
                onClick={handleFullscreen}
                title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && filters.length > 0 && (
          <div className="filters-panel">
            <div className="filters-content">
              {filters.map((filter, index) => (
                <div key={index} className="filter-group">
                  <label className="filter-label">{filter.label}</label>
                  <select 
                    className="filter-select"
                    value={filter.value}
                    onChange={(e) => filter.onChange(e.target.value)}
                  >
                    {filter.options.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              <div className="filter-actions">
                <button className="btn-secondary">Clear All</button>
                <button className="btn-primary">Apply Filters</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Loading Overlay */}
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner">
              <RefreshCw size={24} className="spinning" />
            </div>
            <p>Loading...</p>
          </div>
        )}

        {/* Content */}
        <div className="content-wrapper">
          {children}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="floating-actions">
        <button className="fab" title="Quick Actions">
          <Plus size={20} />
        </button>
        <div className="fab-menu">
          <button className="fab-item" title="New Task">
            <CheckSquare size={16} />
          </button>
          <button className="fab-item" title="New Project">
            <FolderOpen size={16} />
          </button>
          <button className="fab-item" title="Focus Session">
            <Zap size={16} />
          </button>
        </div>
      </div>

      {/* Back to Top Button */}
      <button className="back-to-top" title="Back to Top">
        <ArrowUp size={16} />
      </button>
    </div>
  );
};

export default ProfessionalLayout;




