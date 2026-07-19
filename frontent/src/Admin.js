import { useContext, useState } from "react";
// import { AuthProvider, useAuth } from "./AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "./AuthContext";
import "./templatemo-glass-admin-style.css"



export default function Admin() {
 
 

     const navigate = useNavigate()

    // const {logout} = useAuth()
    // const {logout} = AuthProvider()
    const {logout} = useContext(AuthContext)

    const handleLogout = () => {
        logout()
        navigate("/login")
    }
    

  return (
    
   <>
         
 <h2> Welcome to User Admin Page</h2>
  <Link to={"/test"}>TEST</Link> 
             


         {/* <div classNameName="admin-shell">
          
    <div classNameName="sidebar-backdrop" data-sidebar-close>
      
    </div>

    <aside classNameName="admin-sidebar" id="adminSidebar" aria-label="Main navigation">
      <div classNameName="sidebar-header">
        <a classNameName="brand-mark" href="index.html" aria-label="adminHMD dashboard">
          <span classNameName="brand-icon"><i classNameName="bi bi-grid-1x2-fill" aria-hidden="true"></i></span>
          <span classNameName="brand-copy">
            
            
            <span classNameName="brand-title">adminHMD</span>
            <span classNameName="brand-subtitle">Admin Template</span>
          </span>
        </a>
      </div>

      <nav classNameName="sidebar-nav">
        <a classNameName="nav-link active" href="index.html" aria-current="page">
          <span classNameName="nav-icon"><i classNameName="bi bi-speedometer2" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Dashboard</span>
        </a>
        <a classNameName="nav-link" href="/user">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Users</span>
        </a>
        <a classNameName="nav-link" href="/tcarousel">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Carousel</span>
        </a>
        <a classNameName="nav-link" href="/tcarousel2">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Carousel</span>
        </a>
        <a classNameName="nav-link" href="/tabout">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">About</span>
        </a>
        <a classNameName="nav-link" href="/tfact">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">FActs</span>
        </a>
        <a classNameName="nav-link" href="/tfeature">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Feature</span>
        </a>
        <a classNameName="nav-link" href="/tservice">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Service</span>
        </a>
        <a classNameName="nav-link" href="/tproject">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Project</span>
        </a>
        <a classNameName="nav-link" href="/tteam">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Team</span>
        </a>
        <a classNameName="nav-link" href="/tabletest">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Testimonial</span>
        </a>
        <a classNameName="nav-link" href="/tablecontact">
          <span classNameName="nav-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
          <span classNameName="nav-text">Contact</span>
        </a>
        
       
      </nav>

      <div classNameName="sidebar-user">
        <img classNameName="avatar-img avatar-md sidebar-user-avatar" src="../assets/images/avatar/avatar.jpg" alt="Admin Hasan"/>
        <strong>Admin Hasan</strong>
        <small>Active Workspace</small>
      </div>

      <div classNameName="sidebar-footer">
        <span classNameName="status-dot"></span>
        <span classNameName="sidebar-footer-text">System running smoothly</span>
      </div>
    </aside>

    <div classNameName="admin-main">
      <nav classNameName="navbar admin-navbar navbar-expand bg-white">
        <div classNameName="container-fluid px-3 px-lg-4">
          <button classNameName="sidebar-toggle" type="button" data-sidebar-toggle aria-controls="adminSidebar" aria-expanded="true" aria-label="Toggle sidebar">
            <span></span>
            <span></span>
            <span></span>
          </button>

          <form classNameName="d-none d-md-flex ms-3 flex-grow-1" role="search">
            <input classNameName="form-control search-input" type="search" placeholder="Search users, orders, reports" aria-label="Search"/>
          </form>

          <div classNameName="navbar-actions ms-auto">
            <button classNameName="icon-button theme-toggle" type="button" data-theme-toggle aria-label="Switch color theme" title="Switch color theme">
              <i classNameName="bi bi-moon-stars" data-theme-icon aria-hidden="true"></i>
            </button>
            <div classNameName="dropdown">
              <button classNameName="icon-button" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Notifications">
                <span classNameName="notification-dot"></span>
                <i classNameName="bi bi-bell" aria-hidden="true"></i>
              </button>
              <div classNameName="dropdown-menu dropdown-menu-end notification-menu">
                <div classNameName="dropdown-header fw-bold text-body">Notifications</div>
                <a classNameName="dropdown-item" href="users.html">
                  <span classNameName="notification-title">New user registered</span>
                  <span classNameName="notification-time">4 minutes ago</span>
                </a>
                <a classNameName="dropdown-item" href="charts.html">
                  <span classNameName="notification-title">Revenue target reached</span>
                  <span classNameName="notification-time">32 minutes ago</span>
                </a>
                <a classNameName="dropdown-item" href="settings.html">
                  <span classNameName="notification-title">Security review completed</span>
                  <span classNameName="notification-time">1 hour ago</span>
                </a>
              </div>
            </div>

            <div classNameName="dropdown">
              <button classNameName="profile-button dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                <img classNameName="avatar-img avatar-sm" src="../assets/images/avatar/avatar.jpg" alt="Admin Hasan"/>
                <span classNameName="profile-name d-none d-sm-inline">Admin Hasan</span>
              </button>
              <ul classNameName="dropdown-menu dropdown-menu-end">
                <li><a classNameName="dropdown-item" href="profile.html">Profile</a></li>
                <li><a classNameName="dropdown-item" href="settings.html">Account settings</a></li>
                <li><hr classNameName="dropdown-divider"/></li>
                <li><a classNameName="dropdown-item" href="login.html">Sign out</a></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <main classNameName="dashboard-content">
        <div classNameName="container-fluid px-3 px-lg-4 py-4">
          <div classNameName="page-heading">
            <div classNameName="page-heading-copy">
              <span classNameName="page-icon"><i classNameName="bi bi-speedometer2" aria-hidden="true"></i></span>
              <div>
                <p classNameName="eyebrow mb-1">Overview</p>
                <h1 classNameName="h3 mb-1">Dashboard</h1>
                <p classNameName="text-muted mb-0">Monitor performance, sales, users, and support from one clean workspace.</p>
              </div>
            </div>
            <div classNameName="heading-actions"><button classNameName="btn btn-outline-secondary btn-sm" type="button"><i classNameName="bi bi-download" aria-hidden="true"></i> Export</button><button classNameName="btn btn-primary btn-sm" type="button"><i classNameName="bi bi-file-earmark-plus" aria-hidden="true"></i> Create Report</button></div>
          </div>

          <section classNameName="row g-3 mt-1" aria-label="Dashboard metrics">
            <div classNameName="col-12 col-sm-6 col-xl-3">
              <article classNameName="metric-card metric-primary">
                <div classNameName="metric-top">
                  <span classNameName="metric-label">Revenue</span>
                  <span classNameName="metric-icon"><i classNameName="bi bi-currency-dollar" aria-hidden="true"></i></span>
                </div>
                <div classNameName="metric-value">$48,240</div>
                <div classNameName="metric-meta">
                  <span classNameName="text-success">+12.5%</span>
                  <span>from last month</span>
                </div>
              </article>
            </div>

            <div classNameName="col-12 col-sm-6 col-xl-3">
              <article classNameName="metric-card metric-success">
                <div classNameName="metric-top">
                  <span classNameName="metric-label">Orders</span>
                  <span classNameName="metric-icon"><i classNameName="bi bi-bag-check" aria-hidden="true"></i></span>
                </div>
                <div classNameName="metric-value">1,284</div>
                <div classNameName="metric-meta">
                  <span classNameName="text-success">+8.2%</span>
                  <span>new orders</span>
                </div>
              </article>
            </div>

            <div classNameName="col-12 col-sm-6 col-xl-3">
              <article classNameName="metric-card metric-warning">
                <div classNameName="metric-top">
                  <span classNameName="metric-label">Customers</span>
                  <span classNameName="metric-icon"><i classNameName="bi bi-people" aria-hidden="true"></i></span>
                </div>
                <div classNameName="metric-value">8,742</div>
                <div classNameName="metric-meta">
                  <span classNameName="text-success">+5.1%</span>
                  <span>active users</span>
                </div>
              </article>
            </div>

            <div classNameName="col-12 col-sm-6 col-xl-3">
              <article classNameName="metric-card metric-danger">
                <div classNameName="metric-top">
                  <span classNameName="metric-label">Tickets</span>
                  <span classNameName="metric-icon"><i classNameName="bi bi-life-preserver" aria-hidden="true"></i></span>
                </div>
                <div classNameName="metric-value">36</div>
                <div classNameName="metric-meta">
                  <span classNameName="text-danger">3 urgent</span>
                  <span>need review</span>
                </div>
              </article>
            </div>
          </section>


           <section classNameName="panel mt-3">
            <div classNameName="panel-header">
              <div>
                <h2 classNameName="h5 mb-1 section-title"><i classNameName="bi bi-people" aria-hidden="true"></i><span>Recent Users</span></h2>
                <p classNameName="text-muted mb-0">Latest account activity across the workspace.</p>
              </div>
              <a classNameName="btn btn-outline-secondary btn-sm" href="users.html">Manage Users</a>
            </div>
            <div classNameName="table-responsive">
              <table classNameName="table align-middle mb-0">
                <thead><tr><th scope="col">User</th><th scope="col">Role</th><th scope="col">Team</th><th scope="col">Status</th><th scope="col">Joined</th><th scope="col" classNameName="text-end">Action</th></tr></thead>
                <tbody>
                  <tr>
                    <td>
                      <div classNameName="d-flex align-items-center gap-2">
                        <img classNameName="avatar-img avatar-sm" src="../assets/images/avatar/avatar-1.jpg" alt="Sarah Ahmed"/>
                        <div>
                          <p classNameName="fw-semibold mb-0">Sarah Ahmed</p>
                          <p classNameName="text-muted small mb-0">sarah@example.com</p>
                        </div>
                      </div>
                    </td>
                    <td>Admin</td>
                    <td>Operations</td>
                    <td><span classNameName="badge text-bg-success">Active</span></td>
                    <td>Jan 12, 2026</td>
                    <td classNameName="text-end"><a classNameName="btn btn-light btn-sm" href="user-details.html">View</a></td>
                  </tr>
                  <tr>
                    <td>
                      <div classNameName="d-flex align-items-center gap-2">
                        <img classNameName="avatar-img avatar-sm" src="../assets/images/avatar/avatar-2.jpg" alt="Rafi Khan"/>
                        <div>
                          <p classNameName="fw-semibold mb-0">Rafi Khan</p>
                          <p classNameName="text-muted small mb-0">rafi@example.com</p>
                        </div>
                      </div>
                    </td>
                    <td>Manager</td>
                    <td>Sales</td>
                    <td><span classNameName="badge text-bg-success">Active</span></td>
                    <td>Feb 03, 2026</td>
                    <td classNameName="text-end"><a classNameName="btn btn-light btn-sm" href="user-details.html">View</a></td>
                  </tr>
                  <tr>
                    <td>
                      <div classNameName="d-flex align-items-center gap-2">
                        <img classNameName="avatar-img avatar-sm" src="../assets/images/avatar/avatar-3.jpg" alt="Nadia Islam"/>
                        <div>
                          <p classNameName="fw-semibold mb-0">Nadia Islam</p>
                          <p classNameName="text-muted small mb-0">nadia@example.com</p>
                        </div>
                      </div>
                    </td>
                    <td>Editor</td>
                    <td>Content</td>
                    <td><span classNameName="badge text-bg-warning">Pending</span></td>
                    <td>Mar 18, 2026</td>
                    <td classNameName="text-end"><a classNameName="btn btn-light btn-sm" href="user-details.html">View</a></td>
                  </tr>
                  <tr>
                    <td>
                      <div classNameName="d-flex align-items-center gap-2">
                        <img classNameName="avatar-img avatar-sm" src="../assets/images/avatar/avatar-4.jpg" alt="Mina Torres"/>
                        <div>
                          <p classNameName="fw-semibold mb-0">Mina Torres</p>
                          <p classNameName="text-muted small mb-0">mina@example.com</p>
                        </div>
                      </div>
                    </td>
                    <td>Viewer</td>
                    <td>Finance</td>
                    <td><span classNameName="badge text-bg-secondary">Suspended</span></td>
                    <td>Apr 07, 2026</td>
                    <td classNameName="text-end"><a classNameName="btn btn-light btn-sm" href="user-details.html">View</a></td>
                  </tr>
                  <tr>
                    <td>
                      <div classNameName="d-flex align-items-center gap-2">
                        <img classNameName="avatar-img avatar-sm" src="../assets/images/avatar/avatar-5.jpg" alt="Jon Oliver"/>
                        <div>
                          <p classNameName="fw-semibold mb-0">Jon Oliver</p>
                          <p classNameName="text-muted small mb-0">jon@example.com</p>
                        </div>
                      </div>
                    </td>
                    <td>Analyst</td>
                    <td>Data</td>
                    <td><span classNameName="badge text-bg-success">Active</span></td>
                    <td>Apr 22, 2026</td>
                    <td classNameName="text-end"><a classNameName="btn btn-light btn-sm" href="user-details.html">View</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section> 
        </div>
      </main>

      <footer classNameName="admin-footer">
        <div classNameName="container-fluid px-3 px-lg-4">
          <span>Copyright 2026 adminHMD. <br/> Developed by <a target="_blank" classNameName="fw-bold text-success" href="https://github.com/HasanMahmudDev">Md. Hasan Mahmud</a> • Distributed by <a target="_blank" classNameName="fw-bold text-success" href="https://themewagon.com">ThemeWagon</a> </span>
          <span>Professional dashboard template.</span>
          
        </div>
      </footer>
    </div>
  </div> */}



    {/* <!-- Animated Background --> */}
    <div className="background"></div>
    <div className="orb orb-1"></div>
    <div className="orb orb-2"></div>
    <div className="orb orb-3"></div>

    <div className="dashboard">
        {/* <!-- Sidebar --> */}
        <aside className="sidebar" id="sidebar">
            <div className="sidebar-header">
                <div className="logo">G</div>
                <span className="logo-text">GlassDash</span>
            </div>

            <ul className="nav-menu">
                <li className="nav-section">
                    <span className="nav-section-title">Main Menu</span>
                    <ul>
                        <li className="nav-item">
                            <a href="index.html" className="nav-link active">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                  
                                </svg>
                                Dashboard
                            </a>
                        </li>
                       
                        <li className="nav-item">
                            <a href="/user" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Users
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tcarousel" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Carousel
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tcarousel2" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Carousel
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tabout" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                About
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tfact" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Facts
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tfeature" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Feature
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tservice" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Service
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tproject" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Project
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tteam" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Team
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tabletest" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Testimonial
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tablecontact" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Contact
                            </a>
                        </li>
                       
                    </ul>
                </li>

                <li className="nav-section">
                    <span className="nav-section-title">Account</span>
                    <ul>
                        <li className="nav-item">
                            <a href="login.html" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                                    <polyline points="16 17 21 12 16 7"/>
                                    <line x1="21" y1="12" x2="9" y2="12"/>
                                </svg>
                                <button onClick={handleLogout}>Logout</button>  
                            </a>
                        </li>
                    </ul>
                </li>
            </ul>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="user-avatar">TM</div>
                    <div className="user-info">
                        <div className="user-name">TemplateMo</div>
                        <div className="user-role">Administrator</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"/>
                    </svg>
                </div>
            </div>
        </aside>

        {/* <!-- Main Content --> */}
        <main className="main-content">
            {/* <!-- Top Navbar --> */}
            <nav className="navbar">
                <h1 className="page-title">Dashboard Overview</h1>
                <div className="navbar-right">
                    <div className="search-box">
                        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        </svg>
                        <input type="text" className="search-input" placeholder="Search anything..."/>
                    </div>
                    <button className="nav-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                        </svg>
                        <span className="notification-dot"></span>
                    </button>
                    <button className="nav-btn" id="theme-toggle" title="Toggle Light/Dark Mode">
                        <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="4"/>
                            <path d="M12 2v2"/><path d="M12 20v2"/>
                            <path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/>
                            <path d="M2 12h2"/><path d="M20 12h2"/>
                            <path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/>
                        </svg>
                        <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{display: "none"}}>
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                        </svg>
                    </button>
                </div>
            </nav>

            {/* <!-- Stats Cards --> */}
            <section className="stats-grid">
                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Total Revenue</h3>
                            <div className="stat-value">$84,254</div>
                            <span className="stat-change positive">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
                                +12.5%
                            </span>
                        </div>
                        <div className="stat-icon cyan">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--emerald-light)" stroke-width="2">
                                <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Active Users</h3>
                            <div className="stat-value">24,521</div>
                            <span className="stat-change positive">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
                                +8.2%
                            </span>
                        </div>
                        <div className="stat-icon magenta">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Total Orders</h3>
                            <div className="stat-value">8,461</div>
                            <span className="stat-change negative">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/></svg>
                                -3.1%
                            </span>
                        </div>
                        <div className="stat-icon purple">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--coral)" stroke-width="2">
                                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Conversion Rate</h3>
                            <div className="stat-value">3.24%</div>
                            <span className="stat-change positive">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
                                +2.4%
                            </span>
                        </div>
                        <div className="stat-icon success">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    </div>

    {/* <!-- Mobile Menu Toggle --> */}
    <button className="mobile-menu-toggle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
    </button>

    {/* <!-- Footer --> */}
    <footer className="site-footer">
        <p>Copyright © 2026 Your Company. Designed by <a href="https://templatemo.com" target="_blank" rel="nofollow">TemplateMo</a></p>
    </footer>

  
   </>
  )
}



