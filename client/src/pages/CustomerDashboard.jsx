// Renders the customer dashboard page.
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Appointment from "../components/customer-dashboard/Appointment";
import Pets from "../components/customer-dashboard/Pets";
import "../styles/customer-dashboard/CustomerDashboard.css";
import SidebarProfile from "../components/parent-component/SidebarProfile";
import CustomerSidebarNav from "../components/customer-dashboard/CustomerSidebarNav";
import Tasks from "../components/customer-dashboard/Tasks";
import Main from "../components/customer-dashboard/Main";
import Profile from "../components/customer-dashboard/Profile";
import NotificationsPage from "../components/parent-component/notifications/NotificationsPage";
import { NotificationsProvider } from "../components/parent-component/notifications/NotificationsContext";
import { CUSTOMER_SECTION_TITLES } from "../constants/customer/customer-dashboard";
import { getCustomerDashboardData } from "../services/customer-dashboard/customer-dashboard-service";

/**
 * Renders the customer dashboard and its selected account section.
 * @returns {JSX.Element} The customer dashboard page.
 */
function CustomerDashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [dashboardData] = useState(getCustomerDashboardData);
    const [activeSection, setActiveSection] = useState(() =>
        location.state?.section === "appointments" ? "appointments" : "dashboard"
    );  
    const [previousSection, setPreviousSection] = useState("dashboard");
    const openNotifications = () => {
        setPreviousSection(activeSection);
        setActiveSection("notifications");
    };

    useEffect(() => {
        if (location.state?.section === "appointments") {
            navigate(location.pathname, { replace: true, state: null });
        }
    }, [location.pathname, location.state, navigate]);

    function handleSelectSection(section) {
        if (section === "payment") {
            navigate("/payment/EBP-2026-0847");
            return;
        }
        setActiveSection(section);
    }

    function renderSection() {
        switch (activeSection) {
            case "dashboard":
                return <Main onNavigateSection={handleSelectSection} dashboardData={dashboardData} />;
            case "appointments":
                return (
                    <Appointment
                        initialView={location.state?.view === "appointment-detail" ? "appointment-detail" : "main"}
                        initialAppointmentId={location.state?.appointmentId ?? ""}
                    />
                );
            case "pets":
                return <Pets
                    editPetId={location.state?.editPetId}
                    returnTo={location.state?.returnTo}
                    onReturn={() => navigate(location.state.returnTo, { state: location.state.bookingReturnState })}
                />;
            case "profile":
                return <Profile />;
            case "book":
                navigate("/book-appointment");
                break;
            case "tasks":
                return <Tasks />
            case "review":
                navigate("/reviews");
                break;
            case "payment":
                navigate("/payments");
                break;
            case "notifications":
                return <NotificationsPage onBack={() => setActiveSection(previousSection)} />;
            
            default:
                return (
                    <section>
                        <h1>{CUSTOMER_SECTION_TITLES[activeSection]}</h1>
                        <p>This section is not available yet.</p>
                    </section>
                );
        }
    }

    return (
        <NotificationsProvider onViewAll={openNotifications} onNavigate={setActiveSection}>
        <main className="customer-dashboard">
            <div className="customer-dashboard-layout">
                <aside className="customer-sidebar">
                    <CustomerSidebarNav
                        activeSection={activeSection}
                        onSelect={handleSelectSection}
                    />
                    <SidebarProfile name={dashboardData.customer.fullName} role="Customer account" onLogout={() => { logout(); navigate("/login"); }} />
                </aside>
                <div className="customer-dashboard-content">
                    {renderSection()}
                </div>
            </div>
        </main>
        </NotificationsProvider>
    );
}

export default CustomerDashboard;
