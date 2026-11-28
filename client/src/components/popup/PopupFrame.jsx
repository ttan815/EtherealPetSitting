// shared popup shell, moved here from the owner AppointmentRowActions file so owner and admin pages can reuse it
import { useEffect } from "react";
import "../../styles/owner-dashboard/appointments/Appointments.css";
import "../../styles/popup/PopupFrame.css";

// TODO: reusable <Modal> component not available
/**
 * Renders a centered popup with a dimmed backdrop; closes on Escape, backdrop click or ×.
 * @param {boolean} wide Uses the wider layout (Reschedule, Appointment Details).
 * @param {string} label Accessible name for the dialog.
 * @param {Function} onClose Called when the popup should close.
 * @param {import("react").ReactNode} children The popup content.
 * @returns {JSX.Element} The popup.
 */
export default function PopupFrame({ wide, label, onClose, children }) {
    useEffect(() => {
        function handleKey(e) {
            if (e.key === "Escape") onClose();
        }
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [onClose]);

    return (
        <div className="ap-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
            <div className={`ap-popup ${wide ? "ap-popup-wide" : ""}`} role="dialog" aria-modal="true" aria-label={label}>
                <button type="button" className="ap-popup-close" aria-label="Close" onClick={onClose}>×</button>
                {children}
            </div>
        </div>
    );
}
