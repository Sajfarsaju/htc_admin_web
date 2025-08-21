import React, { useEffect, useState, useRef } from "react";
import {
  FiHome,
  FiLayers,
  FiGrid,
  FiBarChart2,
  FiBox,
  FiUserCheck,
  FiSettings,
  FiLogOut,
  FiChevronDown,
  FiDollarSign,
  FiUser,
  FiPhoneCall,
  FiSliders,
} from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { TbLayoutSidebarRight } from "react-icons/tb";
// import { useDispatch, useSelector } from "react-redux";
// import { logOut } from "../store/slices/authSlice";
import { Link, useNavigate, useLocation } from "react-router-dom";

// Sidebar menu configuration
const menuItems = [
  {
    name: "Dashboard",
    icon: <FiHome size={24} />,
    path: "/",
    id: "dashboard",
    roles: ["admin", "staff", "worker"],
  },
  {
    name: "Branch Management",
    icon: <FiLayers size={24} />,
    subMenu: [
      { name: "Dashboard", path: "/branch/dashboard" },
      { name: "View Branches", path: "/branch" },
      { name: "Branch Reports", path: "/branch/reports" },
      { name: "Branch Settings", path: "/branch/settings" },
      { name: "Add Branch", path: "/branch/add" },
      { name: "Branch Modify", path: "/branch/modify" },
    ],
    id: "branch",
    roles: ["admin"],
  },
  {
    name: "Project Management",
    icon: <FiGrid size={24} />,
    subMenu: [
      {
        name: "Dashboard",
        path: "/project/dashboard",
        roles: ["admin", "worker", "consultant"],
      },
      { name: "Enquiry", path: "/project/enquiry", roles: ["admin"] },
      {
        name: "Leads",
        path: "/project/leads",
        roles: ["admin", "engineer", "consultant"],
      },
      {
        name: "Tour Plan",
        path: "/project/tourplan",
        roles: ["admin", "consultant", "engineer"],
      },
      {
        name: "Daily Report",
        path: "/project/dailyreport",
        roles: ["admin", "worker", "consultant", "engineer"],
      },
      {
        name: "FollowUp",
        path: "/project/follow-up",
        roles: ["admin", "worker", "consultant", "engineer"],
      },
      {
        name: "Confirm",
        path: "/project/confirm",
        roles: ["admin", "worker", "consultant", "engineer"],
      },
      {
        name: "Progress",
        path: "/project/progress",
        roles: ["admin", "worker", "consultant", "engineer"],
      },
      {
        name: "Final",
        path: "/project/final",
        roles: ["admin", "worker", "consultant", "engineer"],
      },
      { name: "Maintenance", path: "/project/maintenance", roles: ["admin"] },
    ],
  },
  {
    name: "Accounting",
    icon: <FiBarChart2 size={24} />,
    subMenu: [
      { name: "Dashboard", path: "/accounting/dashboard" },
      { name: "Sales", path: "/accounting/sales" },
      { name: "Purchases", path: "/accounting/purchases" },
      { name: "Purchases Return", path: "/accounting/purchases-return" },
      { name: "Journal", path: "/accounting/journal" },
      { name: "Ledger", path: "/accounting/ledger" },
      { name: "Accounts", path: "/accounting/accounts" },
      { name: "Payments & Receipts", path: "/accounting/payments-receipts" },
    ],
    roles: ["admin"],
  },
  {
    name: "Reports",
    icon: <FiBarChart2 size={24} />,
    subMenu: [
      { name: "Dashboard", path: "/reports/dashboard" },
      { name: "Daybook", path: "/reports/daybook" },
      { name: "Cashbook", path: "/reports/cashbook" },
      { name: "General Ledger", path: "/reports/general-ledger" },
      { name: "Trial Balance", path: "/reports/trial-balance" },
      { name: "Profit & Loss", path: "/reports/profit-loss" },
      { name: "Balance Sheet", path: "/reports/balance-sheet" },
    ],
    roles: ["admin"],
  },
  {
    name: "Stock Management",
    icon: <FiBox size={24} />,
    subMenu: [
      {
        name: "Dashboard",
        path: "/stock-management/dashboard",
        roles: ["admin"],
      },
      {
        name: "View Stock",
        path: "/stock-management",
        roles: ["admin", "worker", "consultant"],
      },
      {
        name: "Stock Transactions",
        path: "/stock-management/transactions",
        roles: ["admin"],
      },
      {
        name: "Stock Transfer",
        path: "/stock-management/transfer",
        roles: ["admin"],
      },
      {
        name: "Adjustments",
        path: "/stock-management/adjustments",
        roles: ["admin"],
      },
      // {
      //   name: "Returns",
      //   path: "/stock-management/returns",
      //   roles: ["admin"],
      // },
      {
        name: "Products",
        path: "/stock-management/products",
        roles: ["admin"],
      },
      {
        name: "Supplier",
        path: "/stock-management/supplier",
        roles: ["admin"],
      },
    ],
  },
  {
    name: "Employee Management",
    icon: <FiUserCheck size={24} />,
    subMenu: [
      { name: "Dashboard", path: "/employee/dashboard" },
      { name: "View Employees", path: "/employee" },
      { name: "Add Employee", path: "/employee/add" },
      { name: "View Salary", path: "/employee/salary" },
    ],
    roles: ["admin"],
  },
  {
    name: "Payroll",
    icon: <FiDollarSign size={24} />,
    subMenu: [
      {
        name: "Dashboard",
        path: "/payroll",
      },
      {
        name: "Attendance",
        path: "/payroll/attendance/dashboard",
      },
      {
        name: "View Salary",
        path: "/payroll/salary",
      },
      {
        name: "Salary Transactions",
        path: "/payroll/salary/transactions",
      },
      {
        name: "Advance Salary",
        path: "/payroll/advance-salary",
      },
    ],
    roles: ["admin"],
  },
  {
    name: "User Management",
    icon: <FiUser size={24} />,
    path: "/user-management",
    roles: ["admin"],
  },
  {
    name: "Voxbay Integration",
    icon: <FiPhoneCall size={24} />,
    path: "/voxbay",
    roles: ["admin"],
  },
  {
    name: "Settings",
    icon: <FiSliders size={24} />,
    subMenu: [
      { name: "Work Category", path: "/settings/work-categories" },
      { name: "Work Agency", path: "/settings/work-agencies" },
      { name: "Units", path: "/settings/units" },
      { name: "User Roles", path: "/settings/user-roles" },
      { name: "Calendar", path: "/settings/calendar" },
    ],
    roles: ["admin"],
  },
];

const Sidebar = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 768);
  const [isOpen, setIsOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved !== null ? JSON.parse(saved) : isLargeScreen;
  });
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const navigate = useNavigate();
  //   const dispatch = useDispatch();
  //   const user = useSelector((state) => state.auth.user);
  //  const role = useSelector((state) => state.auth.role)?.toLowerCase();

  const role = "admin"; // Replace with actual role from auth state or context
  const user = { username: "Admin User", role_name: "Administrator" }; // Replace with actual user data from auth state or context
  const sidebarRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const parentIdx = menuItems.findIndex(
      (item) =>
        item.subMenu && item.subMenu.some((sub) => sub.path === currentPath)
    );
    if (parentIdx !== -1) setActiveMenu(parentIdx);
  }, [location.pathname]);

  useEffect(() => {
    localStorage.setItem("sidebarOpen", JSON.stringify(isOpen));
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        !isLargeScreen &&
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, isLargeScreen]);

  const handleUserClick = () => setIsUserMenuOpen((open) => !open);
  const toggleMenu = (index) =>
    setActiveMenu(activeMenu === index ? null : index);
  const toggleSidebar = () => setIsOpen((open) => !open);

  const handleSignOut = () => {
    // dispatch(logOut());
    setIsUserMenuOpen(false);
    navigate("/signin");
  };

  const handleLinkClick = () => {
    if (!isLargeScreen) setIsOpen(false);
  };

  const handleMenuClick = (item, index) => {
    if (item.path) {
      navigate(item.path);
      handleLinkClick();
    } else {
      if (!isOpen) {
        setIsOpen(true);
        setActiveMenu(index);
      } else {
        toggleMenu(index);
      }
    }
  };

  return (
    <div className="relative" ref={sidebarRef}>
      <aside
        className={`h-screen max-h-screen transition-all duration-300 ${
          isOpen ? "w-64" : "w-16 md:w-20"
        } fixed top-0 left-0 md:relative z-20 bg-white text-black shadow-lg flex flex-col`}
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        {/* Sidebar Header */}
        <div
          className={`flex items-center p-4 border-b border-gray-200 ${
            isOpen ? "justify-between" : "justify-center"
          }`}
        >
          {isOpen && <span className="text-lg font-bold">Mastercoat ERP</span>}
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
          >
            <TbLayoutSidebarRight size={24} />
          </button>
        </div>

        {/* Sidebar Menu Items */}
        <ul className="mt-4 flex-1 space-y-1 overflow-y-auto px-2">
          {menuItems.map((item, index) => {
            if (
              item.roles &&
              item.roles.length > 0 &&
              !item.roles.includes(role)
            ) {
              return null;
            }

            const filteredSubMenu = item.subMenu
              ? item.subMenu.filter(
                  (sub) =>
                    !sub.roles ||
                    sub.roles.length === 0 ||
                    sub.roles.includes(role)
                )
              : [];

            if (!item.path && filteredSubMenu.length === 0) {
              return null;
            }

            const isSubMenuActive =
              filteredSubMenu.some((sub) => location.pathname === sub.path) ??
              false;
            const isActive = location.pathname === item.path || isSubMenuActive;

            return (
              <li key={index}>
                <div
                  title={!isOpen ? item.name : ""}
                  onClick={() => handleMenuClick(item, index)}
                  className={`flex items-center justify-between py-0 px-2 rounded-md cursor-pointer transition-colors ${
                    isActive
                      ? "bg-gray-200 text-gray-800 font-semibold"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center w-full">
                    <div className="w-12 h-12 flex items-center justify-center">
                      {item.icon}
                    </div>
                    {isOpen && <span>{item.name}</span>}
                  </div>
                  {filteredSubMenu.length > 0 && isOpen && (
                    <FiChevronDown
                      className={`transition-transform duration-200 ${
                        activeMenu === index ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
                {filteredSubMenu.length > 0 && (
                  <ul
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      activeMenu === index && isOpen ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    {filteredSubMenu.map((subItem) => (
                      <li key={subItem.name}>
                        <Link
                          to={subItem.path}
                          onClick={handleLinkClick}
                          className={`block py-2 pl-16 pr-4 text-sm rounded-md transition-colors ${
                            location.pathname === subItem.path
                              ? "text-gray-900 font-semibold"
                              : "text-gray-600 hover:text-black"
                          } hover:bg-gray-50`}
                        >
                          {subItem.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        {/* User Details at the Bottom */}
        <div
          className="p-4 border-t border-gray-200 cursor-pointer relative"
          onClick={handleUserClick}
        >
          <div className="flex items-center">
            <FaUserCircle className="w-10 h-10 text-gray-600 rounded-full flex-shrink-0" />
            {isOpen && user && (
              <div className="ml-3 overflow-hidden">
                <p className="font-semibold truncate">{user.username}</p>
                <p className="text-sm text-gray-500 truncate">
                  {user.role_name}
                </p>
              </div>
            )}
          </div>
          {isUserMenuOpen && (
            <div className="absolute bottom-full left-0 mb-2 w-full bg-white shadow-md rounded-md text-black">
              <div
                className="px-4 py-3 cursor-pointer hover:bg-gray-100 flex items-center"
                onClick={handleSignOut}
              >
                <FiLogOut size={20} className="mr-3" />
                Sign Out
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
