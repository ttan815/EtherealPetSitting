// appointment details popup, moved here from the owner AppointmentTable file
// shared by the owner and admin appointments pages and calendars; admins never see payment details
import PopupFrame from "./PopupFrame";
import { StatusPill } from "../parent-component/appointments/AppointmentTable";
import { assignSitter, formatDay, formatTime } from "../../services/owner-dashboard/appointment-service";
import "../../styles/owner-dashboard/appointments/Appointments.css";

const PawIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <ellipse cx="6" cy="10" rx="2" ry="2.6" /><ellipse cx="10" cy="6" rx="2" ry="2.6" /><ellipse cx="14" cy="6" rx="2" ry="2.6" /><ellipse cx="18" cy="10" rx="2" ry="2.6" />
        <path d="M12 11c-3 0-6 4-6 6.5 0 1.7 1.4 2.5 3 2.5 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.6 0 3-.8 3-2.5C18 15 15 11 12 11z" />
    </svg>
);

/**
 * Renders one label and value row inside a details card.
 * @param {string} label The row label.
 * @param {import("react").ReactNode} children The row value.
 * @returns {JSX.Element} The row.
 */
function InfoRow({ label, children }) {
    return (
        <div className="ap-info-row">
            <span className="ap-info-label">{label}</span>
            <span className="ap-info-value">{children || "—"}</span>
        </div>
    );
}

/**
 * Renders the Appointment Details popup. Payment details and sitter assignment are owner only.
 * @param {Object} appointment The appointment to show.
 * @param {Array<string>} sitters Sitter names for the Sitter dropdown.
 * @param {Function} onClose Closes the popup.
 * @param {Function} onChange Called with the updated appointment when the sitter or a task changes.
 * @param {Object} handlers Optional accept, decline, complete, reschedule and cancel callbacks; buttons only show when given.
 * @param {string} role Who is viewing, "owner" or "admin".
 * @returns {JSX.Element} The popup.
 */
export default function AppointmentDetailsPopup({ appointment: a, sitters = [], onClose, onChange, handlers = {}, role = "owner" }) {
    const isOwner = role === "owner";
    const tasks = a.tasks ?? [];
    const fullDate = new Date(`${a.date}T00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    const subtitleDay = formatDay(a.date) === "Today" ? `Today, ${formatDay(a.date, false)}` : fullDate;
    const editable = !["completed", "cancelled"].includes(a.status);
    const canAssignSitter = isOwner && a.status === "request";
    const showPayment = isOwner && a.deposit != null;

    function changeSitter(value) {
        if (!canAssignSitter) return;
        const sitter = value === "Unassigned" ? null : value;
        const result = assignSitter(a.id, sitter);
        if (result.ok) onChange?.({ ...a, sitter });
    }

    function toggleTask(index) {
        onChange?.({ ...a, tasks: tasks.map((t, i) => (i === index ? { ...t, done: !t.done } : t)) });
    }

    return (
        <PopupFrame wide label={`${a.pet} appointment details`} onClose={onClose}>
            <div className="ap-popup-head">
                <span className="ap-avatar ap-avatar-lg"><PawIcon /></span>
                <div>
                    <h2 className="ap-popup-title">{a.breed ? `${a.pet} · ${a.breed}` : a.pet}</h2>
                    <p className="ap-popup-subtitle">
                        {a.service} · {subtitleDay} · {formatTime(a.time)}{a.length ? ` (${a.length})` : ""}
                    </p>
                    <StatusPill status={a.status} />
                </div>
            </div>

            <div className="ap-details-grid">
                <div className="ap-details-col">
                    <section className="ap-card">
                        <h3 className="ap-card-title">Visit</h3>
                        <InfoRow label="Service">{a.service}</InfoRow>
                        <InfoRow label="Date & time">{fullDate} · {formatTime(a.time)}</InfoRow>
                        <InfoRow label="Length">{a.length}</InfoRow>
                        {canAssignSitter ? (
                            <label className="ap-field">
                                <span className="ap-field-label">Sitter</span>
                                <select className="ap-input" value={a.sitter ?? "Unassigned"} onChange={(e) => changeSitter(e.target.value)}>
                                    {sitters.map((s) => <option key={s} value={s}>{s === "You" ? "You (Angelena)" : s}</option>)}
                                </select>
                            </label>
                        ) : (
                            <InfoRow label="Sitter">{a.sitter ?? "Unassigned"}</InfoRow>
                        )}
                    </section>
                    <section className="ap-card">
                        <h3 className="ap-card-title">Customer</h3>
                        <InfoRow label="Name">{a.customer}</InfoRow>
                        <InfoRow label="Phone">{a.phone}</InfoRow>
                        <InfoRow label="Email">{a.email}</InfoRow>
                        <InfoRow label="Address">{a.address}</InfoRow>
                    </section>
                </div>

                <div className="ap-details-col">
                    <section className="ap-card">
                        <h3 className="ap-card-title">Pet care</h3>
                        {a.allergy && <span className="ap-alert">⚠ {a.allergy}</span>}
                        <div className="ap-care"><span className="ap-info-label">Medication</span>{a.medication || "—"}</div>
                        <div className="ap-care"><span className="ap-info-label">Diet</span>{a.diet || "—"}</div>
                        <div className="ap-care"><span className="ap-info-label">Care notes</span>{a.notes || "—"}</div>
                    </section>
                    <section className="ap-card">
                        <h3 className="ap-card-title">Home access &amp; tasks</h3>
                        <p className="ap-care">{a.access || "—"}</p>
                        {tasks.map((t, i) => (
                            <label key={t.label} className="ap-task">
                                <input type="checkbox" checked={t.done} onChange={() => toggleTask(i)} />
                                {t.label}
                            </label>
                        ))}
                    </section>
                    {/* owner only, hidden for admins */}
                    {showPayment && (
                        <section className="ap-card">
                            <h3 className="ap-card-title">Payment <span className="ap-owner-tag">Owner</span></h3>
                            <InfoRow label="Deposit">${a.deposit.toFixed(2)} {a.payment === "deposit_unpaid" ? "not paid" : "paid"}</InfoRow>
                            <InfoRow label="Balance due">${(a.balance ?? 0).toFixed(2)}</InfoRow>
                        </section>
                    )}
                </div>
            </div>

            <div className="ap-popup-actions ap-popup-actions-split">
                {["confirmed", "in_progress"].includes(a.status) && handlers.onCancel
                    ? <button type="button" className="ap-link ap-link-danger" onClick={() => handlers.onCancel(a)}>Cancel visit</button>
                    : <span />}
                <div className="ap-popup-actions">
                    {a.status === "request" && handlers.onDecline && handlers.onAccept && (
                        <>
                            <button type="button" className="ap-btn ap-btn-outline" onClick={() => handlers.onDecline(a)}>Decline</button>
                            <button type="button" className="ap-btn ap-btn-primary" onClick={() => handlers.onAccept(a)}>Accept</button>
                        </>
                    )}
                    {["confirmed", "in_progress"].includes(a.status) && handlers.onReschedule && (
                        <button type="button" className={`ap-btn ${a.status === "in_progress" ? "ap-btn-outline" : "ap-btn-primary"}`} onClick={() => handlers.onReschedule(a)}>Reschedule</button>
                    )}
                    {a.status === "in_progress" && handlers.onComplete && (
                        <button type="button" className="ap-btn ap-btn-primary" onClick={() => handlers.onComplete(a)}>Mark complete</button>
                    )}
                    {(!editable || !handlers.onAccept) && <button type="button" className="ap-btn ap-btn-outline" onClick={onClose}>Close</button>}
                </div>
            </div>
        </PopupFrame>
    );
}
