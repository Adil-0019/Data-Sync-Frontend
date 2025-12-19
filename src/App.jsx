import React, { useState, useEffect, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import { 
  Upload, Database, Home, FileText, Search, RefreshCw, 
  CheckCircle, AlertCircle, X, Menu, ChevronRight, Download, 
  Eye, Calendar, ChevronLeft, ChevronRight as RightIcon, 
  MoreHorizontal, Filter, SortAsc, SortDesc, Download as DownloadIcon,
  Users, MapPin, Clock
} from "lucide-react";
import "./App.css";

const socket = io("http://10.10.15.140:6969", {
  transports: ["websocket", "polling"]
});

// Toast Component
function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />,
    info: <AlertCircle size={20} />
  };

  const colors = {
    success: "#10b981",
    error: "#ef4444",
    info: "#3b82f6"
  };

  return (
    <div 
      className={`toast ${type}`}
      style={{ backgroundColor: colors[type] }}
    >
      <div className="toast-content">
        {icons[type]}
        <span>{message}</span>
      </div>
      <button className="toast-close" onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  );
}

function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

// Pagination Component
function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange,
  totalItems,
  pageSize,
  onPageSizeChange
}) {
  const pageSizeOptions = [5, 10, 20, 50, 100];
  
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        <span>Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, totalItems)} of {totalItems} entries</span>
      </div>
      
      <div className="pagination-controls">
        <div className="page-size-selector">
          <label>Show:</label>
          <select 
            value={pageSize} 
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="page-size-select"
          >
            {pageSizeOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        
        <nav className="pagination-nav">
          <button
            className="pagination-btn"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          
          <div className="page-numbers">
            {getVisiblePages().map((page, index) => (
              page === '...' ? (
                <span key={`dots-${index}`} className="page-dots">
                  <MoreHorizontal size={16} />
                </span>
              ) : (
                <button
                  key={page}
                  className={`page-number ${currentPage === page ? 'active' : ''}`}
                  onClick={() => onPageChange(page)}
                >
                  {page}
                </button>
              )
            ))}
          </div>
          
          <button
            className="pagination-btn"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            Next
            <RightIcon size={16} />
          </button>
        </nav>
      </div>
    </div>
  );
}

// Navigation
function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <Database className="nav-brand-icon" />
          <span>DataSync Pro</span>
        </div>
        
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu size={24} />
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <Home size={18} />
            <span>Home</span>
          </Link>
          <Link to="/form" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <FileText size={18} />
            <span>Add Data</span>
          </Link>
          <Link to="/mongodb" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <Database size={18} />
            <span>MongoDB</span>
          </Link>
          <Link to="/mysql" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <Database size={18} />
            <span>MySQL</span>
          </Link>
        </div>

        <div className="nav-actions">
          <div className="connection-status">
            <div className={`status-dot ${socket.connected ? 'connected' : 'disconnected'}`} />
            <span>{socket.connected ? 'Connected' : 'Connecting...'}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

// HomePage
function HomePage() {
  return (
    <div className="home-container">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">DataSync Pro</span>
            <br />
            Modern Data Management
          </h1>
          <p className="hero-subtitle">
            Seamlessly manage and synchronize data across MongoDB and MySQL databases
            with our intuitive, real-time platform.
          </p>
          <div className="hero-actions">
            <Link to="/form" className="btn btn-primary btn-lg with-icon">
              <FileText size={20} />
              <span>Get Started</span>
              <ChevronRight size={20} />
            </Link>
            <Link to="/mongodb" className="btn btn-outline btn-lg">
              Explore Data
            </Link>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="database-icons">
            <div className="db-icon mongo">
              <Database size={32} />
              <span>MongoDB</span>
            </div>
            <div className="sync-arrow">⇄</div>
            <div className="db-icon mysql">
              <Database size={32} />
              <span>MySQL</span>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Why Choose DataSync Pro?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Upload size={32} />
            </div>
            <h3>Smart CSV Upload</h3>
            <p>Upload and validate CSV files with real-time preview and automatic error detection.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Database size={32} />
            </div>
            <h3>Dual Database Sync</h3>
            <p>Automatically sync data between MongoDB and MySQL with guaranteed consistency.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Eye size={32} />
            </div>
            <h3>Real-time Monitoring</h3>
            <p>Watch data flow in real-time with live updates and comprehensive analytics.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Search size={32} />
            </div>
            <h3>Advanced Search</h3>
            <p>Powerful search capabilities across both databases with instant results.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// FormPage
function FormPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("single");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
    message: ""
  });

  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [uploadStats, setUploadStats] = useState({ total: 0, valid: 0, invalid: 0 });

  const handleSingleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (!formData.name || !formData.email || !formData.age) {
      setSuccessMessage("Please fill all required fields");
      setIsSubmitting(false);
      setTimeout(() => setSuccessMessage(""), 3000);
      return;
    }

    socket.emit("formData", formData);
    setSuccessMessage("Data submitted successfully!");
    setFormData({ name: "", email: "", age: "", city: "", message: "" });
    
    setIsSubmitting(false);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleSingleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
        setSuccessMessage("Please select a CSV file");
        setFile(null);
        setPreviewData([]);
        return;
      }
      
      setFile(selectedFile);
      parseCSVFile(selectedFile);
      setSuccessMessage("");
    }
  };

  const parseCSVFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.trim().split('\n');
      
      const parsedData = [];
      let validCount = 0;
      let invalidCount = 0;
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const values = line.split(',').map(v => v.trim());
        
        if (values.length >= 5) {
          const record = {
            name: values[0] || '',
            email: values[1] || '',
            age: values[2] || '',
            city: values[3] || '',
            message: values[4] || ''
          };
          
          if (record.name && record.email && record.age && !isNaN(record.age)) {
            record.isValid = true;
            validCount++;
          } else {
            record.isValid = false;
            invalidCount++;
          }
          
          parsedData.push(record);
        } else {
          invalidCount++;
        }
      }
      
      setPreviewData(parsedData.slice(0, 5));
      setUploadStats({
        total: parsedData.length,
        valid: validCount,
        invalid: invalidCount
      });
    };
    reader.readAsText(file);
  };

  const handleCSVSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setSuccessMessage("Please select a CSV file first");
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.trim().split('\n');
        const validRecords = [];
        
        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine) continue;
          
          const values = trimmedLine.split(',').map(v => v.trim());
          if (values.length >= 5) {
            const record = {
              name: values[0],
              email: values[1],
              age: values[2],
              city: values[3],
              message: values[4]
            };
            
            if (record.name && record.email && record.age && !isNaN(record.age)) {
              validRecords.push(record);
            }
          }
        }
        
        if (validRecords.length > 0) {
          socket.emit("formData", validRecords);
          setSuccessMessage(`Successfully uploaded ${validRecords.length} records`);
          setFile(null);
          setPreviewData([]);
          setUploadStats({ total: 0, valid: 0, invalid: 0 });
          document.getElementById('file-input').value = '';
        } else {
          setSuccessMessage("No valid records found");
        }
        setIsSubmitting(false);
      };
      
      reader.readAsText(file);
    } catch (error) {
      setSuccessMessage(`Error processing file: ${error.message}`);
      setIsSubmitting(false);
    }
  };

  const downloadTemplate = () => {
    const template = "Adil Shaikh,adil@example.com,30, Dubai ,Sample message\nSujeet Kamble,sujeet@example.com,25,Virar,Another message";
    const blob = new Blob([template], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.toLowerCase().endsWith('.csv')) {
      setFile(droppedFile);
      parseCSVFile(droppedFile);
    }
  };

  return (
    <div className="form-container">
      <div className="page-header">
        <div>
          <h1>Add Data</h1>
          <p className="page-subtitle">Submit data to both MongoDB and MySQL databases</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline" onClick={() => navigate("/mongodb")}>
            <Database size={18} />
            View MongoDB
          </button>
          <button className="btn btn-outline" onClick={() => navigate("/mysql")}>
            <Database size={18} />
            View MySQL
          </button>
        </div>
      </div>

      <div className="tab-switcher">
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === "single" ? "active" : ""}`}
            onClick={() => setActiveTab("single")}
          >
            <FileText size={18} />
            Single Entry
          </button>
          <button 
            className={`tab-btn ${activeTab === "csv" ? "active" : ""}`}
            onClick={() => setActiveTab("csv")}
          >
            <Upload size={18} />
            CSV Upload
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "single" ? (
            <div className="form-card">
              <h3>Submit Single Record</h3>
              <form onSubmit={handleSingleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="required">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleSingleChange}
                      placeholder="Adil Shaikh"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="required">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleSingleChange}
                      placeholder="adil@example.com"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="required">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleSingleChange}
                      placeholder="21"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleSingleChange}
                      placeholder="Dubai"
                    />
                  </div>
                  
                  <div className="form-group full-width">
                    <label>Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleSingleChange}
                      placeholder="Catch me if you can..."
                      rows="3"
                    />
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary btn-block"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit to Both Databases"}
                </button>
              </form>
            </div>
          ) : (
            <div className="upload-card">
              <div className="upload-header">
                <div>
                  <h3>CSV File Upload</h3>
                  <p className="text-muted">Upload and validate CSV files in bulk</p>
                </div>
                <button 
                  type="button" 
                  className="btn btn-outline"
                  onClick={downloadTemplate}
                >
                  <Download size={18} />
                  Download Template
                </button>
              </div>

              <div className="upload-instructions">
                <h4>📋 Format Requirements</h4>
                <div className="instructions-grid">
                  <div className="instruction-item">
                    <div className="instruction-icon">📄</div>
                    <div>
                      <strong>File Format</strong>
                      <p>CSV files only (.csv extension)</p>
                    </div>
                  </div>
                  <div className="instruction-item">
                    <div className="instruction-icon">📝</div>
                    <div>
                      <strong>Format</strong>
                      <p>Name, Email, Age, City, Message</p>
                    </div>
                  </div>
                  <div className="instruction-item">
                    <div className="instruction-icon">⚡</div>
                    <div>
                      <strong>Validation</strong>
                      <p>Real-time data validation</p>
                    </div>
                  </div>
                </div>
              </div>

              <div 
                className={`drop-zone ${file ? 'has-file' : ''}`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="drop-zone-content">
                  <Upload size={48} className="upload-icon" />
                  <div>
                    <h4>Drop your CSV file here</h4>
                    <p className="text-muted">or click to browse files</p>
                  </div>
                  <input
                    type="file"
                    id="file-input"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="file-input"
                  />
                  <label htmlFor="file-input" className="btn btn-secondary">
                    Browse Files
                  </label>
                </div>
              </div>

              {file && (
                <div className="file-details-card">
                  <div className="file-header">
                    <div className="file-info">
                      <FileText size={24} />
                      <div>
                        <h5>{file.name}</h5>
                        <p>{(file.size / 1024).toFixed(2)} KB</p>
                      </div>
                    </div>
                    <button 
                      className="btn btn-icon"
                      onClick={() => {
                        setFile(null);
                        setPreviewData([]);
                        setUploadStats({ total: 0, valid: 0, invalid: 0 });
                        document.getElementById('file-input').value = '';
                      }}
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="stats-grid">
                    <div className="stat-item">
                      <span className="stat-label">Total Records</span>
                      <span className="stat-value">{uploadStats.total}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label valid">Valid</span>
                      <span className="stat-value">{uploadStats.valid}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label invalid">Invalid</span>
                      <span className="stat-value">{uploadStats.invalid}</span>
                    </div>
                  </div>

                  {previewData.length > 0 && (
                    <div className="preview-section">
                      <h5>Preview ({Math.min(5, previewData.length)} records)</h5>
                      <div className="preview-table">
                        <div className="table-header">
                          <div>Name</div>
                          <div>Email</div>
                          <div>Age</div>
                          <div>Status</div>
                        </div>
                        {previewData.map((row, index) => (
                          <div 
                            key={index} 
                            className={`table-row ${!row.isValid ? 'invalid' : ''}`}
                          >
                            <div>{row.name || '-'}</div>
                            <div>{row.email || '-'}</div>
                            <div>{row.age || '-'}</div>
                            <div>
                              {row.isValid ? (
                                <CheckCircle size={16} className="text-success" />
                              ) : (
                                <AlertCircle size={16} className="text-error" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="upload-actions">
                <button 
                  type="button" 
                  className="btn btn-primary btn-block"
                  onClick={handleCSVSubmit}
                  disabled={!file || isSubmitting || uploadStats.valid === 0}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="spin" size={18} />
                      Uploading...
                    </>
                  ) : (
                    `Upload ${uploadStats.valid} Valid Records`
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {successMessage && (
        <div className={`alert ${successMessage.includes('Successfully') ? 'alert-success' : 'alert-error'}`}>
          {successMessage}
        </div>
      )}
    </div>
  );
}

// Enhanced DataPage with proper table structure
function DataPage({ 
  title, 
  subtitle, 
  data, 
  isLoading, 
  searchTerm, 
  onSearchChange, 
  onRefresh, 
  lastUpdate, 
  type 
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });
  const [filters, setFilters] = useState({
    city: '',
    ageRange: { min: '', max: '' }
  });

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = [...data];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    // Apply city filter
    if (filters.city) {
      filtered = filtered.filter(item => 
        item.city?.toLowerCase().includes(filters.city.toLowerCase())
      );
    }
    
    // Apply age range filter
    if (filters.ageRange.min || filters.ageRange.max) {
      filtered = filtered.filter(item => {
        const age = parseInt(item.age);
        if (isNaN(age)) return false;
        
        const min = filters.ageRange.min ? parseInt(filters.ageRange.min) : 0;
        const max = filters.ageRange.max ? parseInt(filters.ageRange.max) : 120;
        
        return age >= min && age <= max;
      });
    }
    
    // Apply sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return filtered;
  }, [data, searchTerm, filters, sortConfig]);

  // Paginate data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredAndSortedData.slice(startIndex, startIndex + pageSize);
  }, [filteredAndSortedData, currentPage, pageSize]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters, pageSize]);

  // Calculate stats
  const stats = {
    total: filteredAndSortedData.length,
    cities: new Set(filteredAndSortedData.map(d => d.city).filter(Boolean)).size,
    avgAge: Math.round(filteredAndSortedData.reduce((a, b) => a + (parseInt(b.age) || 0), 0) / filteredAndSortedData.length) || 0
  };

  // Handle sort
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Clear filters
  const clearFilters = () => {
    setFilters({ city: '', ageRange: { min: '', max: '' } });
  };

  // Export data
  const exportData = () => {
    const csv = [
      ['Name', 'Email', 'Age', 'City', 'Message', 'Timestamp'].join(','),
      ...filteredAndSortedData.map(item => [
        item.name,
        item.email,
        item.age,
        item.city,
        `"${(item.message || '').replace(/"/g, '""')}"`,
        new Date(item.timestamp).toISOString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(' ', '_')}_data_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="data-container">
      <div className="page-header">
        <div>
          <h1>{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
          {lastUpdate && (
            <p className="last-update">
              <Clock size={14} />
              Last updated: {lastUpdate.toLocaleTimeString()}
            </p>
          )}
        </div>
        <div className="header-actions">
          <button 
            onClick={exportData}
            className="btn btn-outline with-icon"
            disabled={filteredAndSortedData.length === 0}
          >
            <DownloadIcon size={18} />
            Export CSV
          </button>
          <button 
            onClick={onRefresh} 
            className="btn btn-primary with-icon"
            disabled={isLoading}
          >
            <RefreshCw className={isLoading ? "spin" : ""} size={18} />
            {isLoading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-card-content">
            <Users size={24} className="stat-icon" />
            <div>
              <h3>{stats.total}</h3>
              <p>Total Records</p>
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-content">
            <MapPin size={24} className="stat-icon" />
            <div>
              <h3>{stats.cities}</h3>
              <p>Cities</p>
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-card-content">
            <div className="stat-icon">🎂</div>
            <div>
              <h3>{stats.avgAge}</h3>
              <p>Avg. Age</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-content">
            <Database size={24} className="stat-icon" />
            <div>
              <h3>{data.length}</h3>
              <p>Total in DB</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="search-filters-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search records..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => onSearchChange("")}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="filters-section">
          <div className="filter-group">
            <label className="filter-label">
              <Filter size={16} />
              City
            </label>
            <input
              type="text"
              placeholder="Filter by city..."
              value={filters.city}
              onChange={(e) => setFilters(prev => ({ ...prev, city: e.target.value }))}
              className="filter-input"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Age Range</label>
            <div className="age-range-inputs">
              <input
                type="number"
                placeholder="Min"
                value={filters.ageRange.min}
                onChange={(e) => setFilters(prev => ({ 
                  ...prev, 
                  ageRange: { ...prev.ageRange, min: e.target.value }
                }))}
                className="filter-input small"
                min="0"
                max="120"
              />
              <span className="range-separator">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.ageRange.max}
                onChange={(e) => setFilters(prev => ({ 
                  ...prev, 
                  ageRange: { ...prev.ageRange, max: e.target.value }
                }))}
                className="filter-input small"
                min="0"
                max="120"
              />
            </div>
          </div>

          {(filters.city || filters.ageRange.min || filters.ageRange.max) && (
            <button 
              onClick={clearFilters}
              className="btn btn-icon clear-filters"
            >
              <X size={16} />
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Data Table */}
      {isLoading ? (
        <div className="loading-state">
          <RefreshCw className="spin" size={32} />
          <p>Loading {title}...</p>
        </div>
      ) : (
        <>
          <div className="data-table-container">
            <div className="table-wrapper">
              <div className={`table-header ${type}`}>
                {type === 'mysql' && (
                  <div className="table-cell">
                    <button 
                      className="sortable-header"
                      onClick={() => handleSort('id')}
                    >
                      ID
                      {sortConfig.key === 'id' && (
                        sortConfig.direction === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                      )}
                    </button>
                  </div>
                )}
                
                <div className="table-cell">
                  <button 
                    className="sortable-header"
                    onClick={() => handleSort('name')}
                  >
                    Name
                    {sortConfig.key === 'name' && (
                      sortConfig.direction === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                    )}
                  </button>
                </div>
                
                <div className="table-cell">
                  <button 
                    className="sortable-header"
                    onClick={() => handleSort('email')}
                  >
                    Email
                    {sortConfig.key === 'email' && (
                      sortConfig.direction === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                    )}
                  </button>
                </div>
                
                <div className="table-cell">
                  <button 
                    className="sortable-header"
                    onClick={() => handleSort('age')}
                  >
                    Age
                    {sortConfig.key === 'age' && (
                      sortConfig.direction === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                    )}
                  </button>
                </div>
                
                <div className="table-cell">
                  <button 
                    className="sortable-header"
                    onClick={() => handleSort('city')}
                  >
                    City
                    {sortConfig.key === 'city' && (
                      sortConfig.direction === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                    )}
                  </button>
                </div>
                
                <div className="table-cell">
                  <span>Message</span>
                </div>
                
                <div className="table-cell">
                  <button 
                    className="sortable-header"
                    onClick={() => handleSort('timestamp')}
                  >
                    Timestamp
                    {sortConfig.key === 'timestamp' && (
                      sortConfig.direction === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
                    )}
                  </button>
                </div>
              </div>
              
              <div className="table-body">
                {paginatedData.map((item) => (
                  <div key={item._id || item.id} className={`table-row ${type}`}>
                    {type === 'mysql' && (
                      <div className="table-cell">
                        <span className="badge">#{item.id}</span>
                      </div>
                    )}
                    
                    <div className="table-cell">
                      <div className="user-name">{item.name}</div>
                    </div>
                    
                    <div className="table-cell">
                      <div className="user-email">{item.email}</div>
                    </div>
                    
                    <div className="table-cell">
                      <span className="age-badge">{item.age}</span>
                    </div>
                    
                    <div className="table-cell">
                      <span className="city-badge">{item.city || 'Unknown'}</span>
                    </div>
                    
                    <div className="table-cell">
                      <div className="message-cell">
                        {item.message || '-'}
                      </div>
                    </div>
                    
                    <div className="table-cell timestamp">
                      {new Date(item.timestamp).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pagination */}
          {filteredAndSortedData.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(filteredAndSortedData.length / pageSize)}
              onPageChange={setCurrentPage}
              totalItems={filteredAndSortedData.length}
              pageSize={pageSize}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
            />
          )}

          {/* Empty State */}
          {filteredAndSortedData.length === 0 && (
            <div className="empty-state">
              <Database size={48} />
              <h3>No records found</h3>
              <p className="text-muted">
                {searchTerm || filters.city || filters.ageRange.min || filters.ageRange.max 
                  ? "Try adjusting your search or filters" 
                  : "No data available"}
              </p>
              {(searchTerm || filters.city || filters.ageRange.min || filters.ageRange.max) && (
                <button 
                  onClick={clearFilters}
                  className="btn btn-outline"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// MongoDB Page
function MongoDBPage() {
  const [mongoData, setMongoData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchMongoData = () => {
    setIsLoading(true);
    socket.emit("getMongoData");
    socket.once("mongoData", (docs) => {
      setMongoData(docs);
      setIsLoading(false);
      setLastUpdate(new Date());
    });
  };

  useEffect(() => {
    fetchMongoData();
    const handleDataUpdate = () => fetchMongoData();
    socket.on("dataUpdated", handleDataUpdate);
    const interval = setInterval(fetchMongoData, 30000);
    return () => {
      socket.off("dataUpdated", handleDataUpdate);
      clearInterval(interval);
    };
  }, []);

  return (
    <DataPage
      title="MongoDB Data"
      subtitle="NoSQL Database Collection"
      data={mongoData}
      isLoading={isLoading}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      onRefresh={fetchMongoData}
      lastUpdate={lastUpdate}
      type="mongodb"
    />
  );
}

// MySQL Page
function MySQLPage() {
  const [sqlData, setSqlData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchSqlData = () => {
    setIsLoading(true);
    socket.emit("getSqlData");
    socket.once("sqlData", (rows) => {
      setSqlData(rows);
      setIsLoading(false);
      setLastUpdate(new Date());
    });
  };

  useEffect(() => {
    fetchSqlData();
    const handleDataUpdate = () => fetchSqlData();
    socket.on("dataUpdated", handleDataUpdate);
    const interval = setInterval(fetchSqlData, 30000);
    return () => {
      socket.off("dataUpdated", handleDataUpdate);
      clearInterval(interval);
    };
  }, []);

  return (
    <DataPage
      title="MySQL Data"
      subtitle="Relational Database"
      data={sqlData}
      isLoading={isLoading}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      onRefresh={fetchSqlData}
      lastUpdate={lastUpdate}
      type="mysql"
    />
  );
}

// Main App Component
function App() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleDataUpdate = (updateInfo) => {
      addToast({
        message: updateInfo.message || "New data added successfully",
        type: "info"
      });
    };

    const handleConnection = () => {
      addToast({
        message: "Connected to server",
        type: "success"
      });
    };

    const handleDisconnect = () => {
      addToast({
        message: "Disconnected from server",
        type: "error"
      });
    };

    socket.on("dataUpdated", handleDataUpdate);
    socket.on("connect", handleConnection);
    socket.on("disconnect", handleDisconnect);

    return () => {
      socket.off("dataUpdated", handleDataUpdate);
      socket.off("connect", handleConnection);
      socket.off("disconnect", handleDisconnect);
    };
  }, []);

  const addToast = (toast) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, ...toast }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <Router>
      <div className="app">
        <ToastContainer toasts={toasts} removeToast={removeToast} />
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/form" element={<FormPage />} />
            <Route path="/mongodb" element={<MongoDBPage />} />
            <Route path="/mysql" element={<MySQLPage />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <Database size={20} />
              <span>DataSync Pro v1.0</span>
            </div>
            <div className="footer-section">
              <span>© 2024 Data Management System</span>
              <span className="footer-divider">•</span>
              <span>Dual Database: MongoDB & MySQL</span>
            </div>
            <div className="footer-section">
              <div className={`connection-badge ${socket.connected ? 'connected' : 'disconnected'}`}>
                <div className="badge-dot" />
                {socket.connected ? 'Live' : 'Offline'}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;