// decline booking popup, moved here from the owner AppointmentRowActions file so owner and admin pages can reuse it
import { useState } from "react";
import PopupFrame from "./PopupFrame";

/**
 * Renders the Decline Booking popup with an optional message to the customer.
 * @param {Object} appointment The booking request being declined.
 * @param {Function} onClose Closes the popup without declining.
 * @param {Function} onConfirm Called with the message when Decline request is clicked.
 * @returns {JSX.Element} The popup.
 */
export default function DeclineBookingPopup({ appointment, onClose, onConfirm }) {
    const [message, setMessage] = useState("");
    const refund = appointment.payment === "deposit_paid"
        ? `${appointment.customer} will be notified, and their $${appointment.deposit} deposit will be refunded.`
        : `${appointment.customer} will be notified.`;

    return (
        <PopupFrame label="Decline booking request" onClose={onClose}>
            <div className="ap-popup-head">
                <span className="ap-popup-icon ap-popup-icon-danger" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="m15 9-6 6M9 9l6 6" /></svg>
                </span>
                <div>
                    <h2 className="ap-popup-title">Decline {appointment.pet}’s booking request?</h2>
                    <p className="ap-popup-subtitle">{refund}</p>
                </div>
            </div>
            <label className="ap-field">
                <span className="ap-field-label">Message to the customer <span className="ap-optional">Optional</span></span>
                <textarea
                    className="ap-input ap-textarea"
                    placeholder="e.g. Sorry, we’re fully booked that weekend."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    autoFocus
                />
            </label>
            <div className="ap-popup-actions">
                <button type="button" className="ap-btn ap-btn-outline" onClick={onClose}>Cancel</button>
                <button type="button" className="ap-btn ap-btn-danger" onClick={() => onConfirm(message.trim())}>Decline request</button>
            </div>
        </PopupFrame>
    );
}
