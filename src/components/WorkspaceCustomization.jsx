import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  Layout, 
  Settings, 
  Monitor, 
  Smartphone, 
  Tablet,
  Eye,
  EyeOff,
  Save,
  RotateCcw,
  Download,
  Upload,
  Zap,
  Moon,
  Sun,
  Sparkles
} from 'lucide-react';

const WorkspaceCustomization = ({ onThemeChange, onLayoutChange }) => {
  const [customization, setCustomization] = useState({
    theme: 'light',
    primaryColor: '#3b82f6',
    secondaryColor: '#8b5cf6',
    accentColor: '#10b981',
    layout: 'default',
    density: 'comfortable',
    animations: true,
    sounds: true,
    notifications: true,
    sidebar: 'expanded',
    header: 'visible',
    footer: 'hidden'
  });

  const [previewMode, setPreviewMode] = useState('desktop');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customThemes, setCustomThemes] = useState([]);

  const colorPresets = [
    { name: 'Ocean Blue', primary: '#3b82f6', secondary: '#1e40af', accent: '#06b6d4' },
    { name: 'Forest Green', primary: '#10b981', secondary: '#059669', accent: '#84cc16' },
    { name: 'Sunset Orange', primary: '#f59e0b', secondary: '#d97706', accent: '#ef4444' },
    { name: 'Purple Dream', primary: '#8b5cf6', secondary: '#7c3aed', accent: '#ec4899' },
    { name: 'Midnight Dark', primary: '#1f2937', secondary: '#111827', accent: '#6366f1' },
    { name: 'Rose Gold', primary: '#f43f5e', secondary: '#e11d48', accent: '#fbbf24' }
  ];

  const layoutOptions = [
    { value: 'default', label: 'Default', icon: <Layout size={20} />, description: 'Standard layout with sidebar' },
    { value: 'compact', label: 'Compact', icon: <Monitor size={20} />, description: 'Dense layout for power users' },
    { value: 'minimal', label: 'Minimal', icon: <Eye size={20} />, description: 'Clean, distraction-free interface' },
    { value: 'grid', label: 'Grid', icon: <Zap size={20} />, description: 'Card-based grid layout' }
  ];

  const densityOptions = [
    { value: 'compact', label: 'Compact', description: 'More content, less spacing' },
    { value: 'comfortable', label: 'Comfortable', description: 'Balanced spacing' },
    { value: 'spacious', label: 'Spacious', description: 'More breathing room' }
  ];

  const previewModes = [
    { value: 'desktop', label: 'Desktop', icon: <Monitor size={16} /> },
    { value: 'tablet', label: 'Tablet', icon: <Tablet size={16} /> },
    { value: 'mobile', label: 'Mobile', icon: <Smartphone size={16} /> }
  ];

  useEffect(() => {
    // Load saved customization from localStorage
    const saved = localStorage.getItem('workspaceCustomization');
    if (saved) {
      setCustomization(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Save customization to localStorage
    localStorage.setItem('workspaceCustomization', JSON.stringify(customization));
    
    // Apply theme changes
    if (onThemeChange) {
      onThemeChange(customization);
    }
  }, [customization, onThemeChange]);

  const handleColorChange = (colorType, color) => {
    setCustomization(prev => ({
      ...prev,
      [colorType]: color
    }));
  };

  const handlePresetSelect = (preset) => {
    setCustomization(prev => ({
      ...prev,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    }));
  };

  const handleLayoutChange = (layout) => {
    setCustomization(prev => ({
      ...prev,
      layout
    }));
    
    if (onLayoutChange) {
      onLayoutChange(layout);
    }
  };

  const handleDensityChange = (density) => {
    setCustomization(prev => ({
      ...prev,
      density
    }));
  };

  const handleToggle = (setting) => {
    setCustomization(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const resetToDefault = () => {
    setCustomization({
      theme: 'light',
      primaryColor: '#3b82f6',
      secondaryColor: '#8b5cf6',
      accentColor: '#10b981',
      layout: 'default',
      density: 'comfortable',
      animations: true,
      sounds: true,
      notifications: true,
      sidebar: 'expanded',
      header: 'visible',
      footer: 'hidden'
    });
  };

  const exportCustomization = () => {
    const dataStr = JSON.stringify(customization, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'workspace-customization.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const importCustomization = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          setCustomization(imported);
        } catch (error) {
          console.error('Error importing customization:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  const createCustomTheme = () => {
    const themeName = prompt('Enter theme name:');
    if (themeName) {
      const newTheme = {
        name: themeName,
        primary: customization.primaryColor,
        secondary: customization.secondaryColor,
        accent: customization.accentColor
      };
      setCustomThemes(prev => [...prev, newTheme]);
    }
  };

  return (
    <div className="workspace-customization">
      <div className="customization-header">
        <div className="header-left">
          <div className="header-icon">
            <Palette size={32} />
            <div className="icon-glow"></div>
          </div>
          <div className="header-content">
            <h2>Workspace Customization</h2>
            <p>Personalize your workspace to match your style and preferences</p>
          </div>
        </div>
        <div className="header-actions">
          <button onClick={resetToDefault} className="action-btn secondary">
            <RotateCcw size={16} />
            Reset
          </button>
          <button onClick={exportCustomization} className="action-btn secondary">
            <Download size={16} />
            Export
          </button>
          <label className="action-btn secondary">
            <Upload size={16} />
            Import
            <input
              type="file"
              accept=".json"
              onChange={importCustomization}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      <div className="customization-content">
        {/* Preview Section */}
        <div className="preview-section">
          <div className="preview-header">
            <h3>Live Preview</h3>
            <div className="preview-controls">
              {previewModes.map(mode => (
                <button
                  key={mode.value}
                  onClick={() => setPreviewMode(mode.value)}
                  className={`preview-btn ${previewMode === mode.value ? 'active' : ''}`}
                >
                  {mode.icon}
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
          <div className={`preview-container ${previewMode}`}>
            <div className="preview-workspace" style={{
              '--primary-color': customization.primaryColor,
              '--secondary-color': customization.secondaryColor,
              '--accent-color': customization.accentColor
            }}>
              <div className="preview-sidebar">
                <div className="preview-sidebar-item"></div>
                <div className="preview-sidebar-item"></div>
                <div className="preview-sidebar-item"></div>
              </div>
              <div className="preview-main">
                <div className="preview-header-bar"></div>
                <div className="preview-content">
                  <div className="preview-card"></div>
                  <div className="preview-card"></div>
                  <div className="preview-card"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Color Customization */}
        <div className="customization-section">
          <h3>Color Scheme</h3>
          <div className="color-presets">
            <h4>Preset Themes</h4>
            <div className="preset-grid">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => handlePresetSelect(preset)}
                  className="preset-btn"
                  title={preset.name}
                >
                  <div className="preset-colors">
                    <div className="preset-color" style={{ backgroundColor: preset.primary }}></div>
                    <div className="preset-color" style={{ backgroundColor: preset.secondary }}></div>
                    <div className="preset-color" style={{ backgroundColor: preset.accent }}></div>
                  </div>
                  <span className="preset-name">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="custom-colors">
            <h4>Custom Colors</h4>
            <div className="color-inputs">
              <div className="color-input-group">
                <label>Primary Color</label>
                <div className="color-input">
                  <input
                    type="color"
                    value={customization.primaryColor}
                    onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                  />
                  <input
                    type="text"
                    value={customization.primaryColor}
                    onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                    className="color-text"
                  />
                </div>
              </div>
              <div className="color-input-group">
                <label>Secondary Color</label>
                <div className="color-input">
                  <input
                    type="color"
                    value={customization.secondaryColor}
                    onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                  />
                  <input
                    type="text"
                    value={customization.secondaryColor}
                    onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                    className="color-text"
                  />
                </div>
              </div>
              <div className="color-input-group">
                <label>Accent Color</label>
                <div className="color-input">
                  <input
                    type="color"
                    value={customization.accentColor}
                    onChange={(e) => handleColorChange('accentColor', e.target.value)}
                  />
                  <input
                    type="text"
                    value={customization.accentColor}
                    onChange={(e) => handleColorChange('accentColor', e.target.value)}
                    className="color-text"
                  />
                </div>
              </div>
            </div>
            <button onClick={createCustomTheme} className="create-theme-btn">
              <Sparkles size={16} />
              Save as Custom Theme
            </button>
          </div>
        </div>

        {/* Layout Options */}
        <div className="customization-section">
          <h3>Layout & Density</h3>
          <div className="layout-options">
            <h4>Layout Style</h4>
            <div className="layout-grid">
              {layoutOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => handleLayoutChange(option.value)}
                  className={`layout-btn ${customization.layout === option.value ? 'active' : ''}`}
                >
                  <div className="layout-icon">{option.icon}</div>
                  <div className="layout-info">
                    <div className="layout-name">{option.label}</div>
                    <div className="layout-description">{option.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="density-options">
            <h4>Content Density</h4>
            <div className="density-selector">
              {densityOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => handleDensityChange(option.value)}
                  className={`density-btn ${customization.density === option.value ? 'active' : ''}`}
                >
                  <div className="density-name">{option.label}</div>
                  <div className="density-description">{option.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="customization-section">
          <div className="section-header">
            <h3>Advanced Settings</h3>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="toggle-advanced"
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced
            </button>
          </div>

          <div className="basic-settings">
            <div className="setting-item">
              <div className="setting-info">
                <label>Animations</label>
                <p>Enable smooth transitions and animations</p>
              </div>
              <button
                onClick={() => handleToggle('animations')}
                className={`toggle-btn ${customization.animations ? 'active' : ''}`}
              >
                <div className="toggle-slider"></div>
              </button>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>Sounds</label>
                <p>Play audio feedback for actions</p>
              </div>
              <button
                onClick={() => handleToggle('sounds')}
                className={`toggle-btn ${customization.sounds ? 'active' : ''}`}
              >
                <div className="toggle-slider"></div>
              </button>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>Notifications</label>
                <p>Show smart notifications and alerts</p>
              </div>
              <button
                onClick={() => handleToggle('notifications')}
                className={`toggle-btn ${customization.notifications ? 'active' : ''}`}
              >
                <div className="toggle-slider"></div>
              </button>
            </div>
          </div>

          {showAdvanced && (
            <div className="advanced-settings">
              <div className="setting-item">
                <div className="setting-info">
                  <label>Sidebar</label>
                  <p>Control sidebar visibility and behavior</p>
                </div>
                <select
                  value={customization.sidebar}
                  onChange={(e) => setCustomization(prev => ({ ...prev, sidebar: e.target.value }))}
                  className="setting-select"
                >
                  <option value="expanded">Expanded</option>
                  <option value="collapsed">Collapsed</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <label>Header</label>
                  <p>Show or hide the main header</p>
                </div>
                <select
                  value={customization.header}
                  onChange={(e) => setCustomization(prev => ({ ...prev, header: e.target.value }))}
                  className="setting-select"
                >
                  <option value="visible">Visible</option>
                  <option value="hidden">Hidden</option>
                  <option value="compact">Compact</option>
                </select>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <label>Footer</label>
                  <p>Control footer visibility</p>
                </div>
                <select
                  value={customization.footer}
                  onChange={(e) => setCustomization(prev => ({ ...prev, footer: e.target.value }))}
                  className="setting-select"
                >
                  <option value="hidden">Hidden</option>
                  <option value="visible">Visible</option>
                  <option value="minimal">Minimal</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Custom Themes */}
        {customThemes.length > 0 && (
          <div className="customization-section">
            <h3>Your Custom Themes</h3>
            <div className="custom-themes">
              {customThemes.map((theme, index) => (
                <div key={index} className="custom-theme">
                  <div className="theme-preview">
                    <div className="theme-colors">
                      <div className="theme-color" style={{ backgroundColor: theme.primary }}></div>
                      <div className="theme-color" style={{ backgroundColor: theme.secondary }}></div>
                      <div className="theme-color" style={{ backgroundColor: theme.accent }}></div>
                    </div>
                  </div>
                  <div className="theme-info">
                    <div className="theme-name">{theme.name}</div>
                    <div className="theme-actions">
                      <button
                        onClick={() => handlePresetSelect(theme)}
                        className="apply-btn"
                      >
                        Apply
                      </button>
                      <button
                        onClick={() => setCustomThemes(prev => prev.filter((_, i) => i !== index))}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkspaceCustomization;




