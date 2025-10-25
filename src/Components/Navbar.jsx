import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Css/Navbar.css";
import { FaThLarge, FaProjectDiagram, FaDatabase, FaGlobe, FaShareAlt, FaClock, FaUsers, FaCloud, FaRocket, FaCog } from "react-icons/fa";

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <div className="navbar">
            <div className="navbar-logo">
                
                <FaRocket size={20} style={{ marginRight: 20 }} />
                <div>
                    <div className="navbar-app-title"><i>SHIPLY</i></div>
                </div>
            </div>
            <nav>
                <ul className="navbar-list">
                    <li className="navbar-item active">
                        <a href="#" className="navbar-link">
                            <FaThLarge className="navbar-icon"  />
                            Overview
                        </a>
                    </li>
                    <li className="navbar-item">
                        <button 
                            className="nav-item" 
                            onClick={() => navigate('/my-projects')}
                        >
                            <FaProjectDiagram className="navbar-icon" />
                            Projects
                        </button>
                    </li>
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">
                            <FaDatabase className="navbar-icon" />
                            Database
                        </a>
                    </li>
                </ul>
            
                <ul className="navbar-list">
                    <li className="navbar-item">
                        <Link to="/my-projects" className="nav-link">My Projects</Link>
                    </li>
                </ul>
                
                <ul className="navbar-list">
                    
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">
                            <FaCog className="navbar-icon" />
                            Setting
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Navbar;
