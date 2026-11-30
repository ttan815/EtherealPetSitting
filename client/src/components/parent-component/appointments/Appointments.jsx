import { useCallback, useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import AppointmentFilter from "./AppointmentFilter";
import AppointmentTable from "./AppointmentTableContent";
import AppointmentDetailsPopup from "../../popup/AppointmentDetailsPopup";
import { acceptAppointment, cancelAppointment, declineAppointment, filterAppointments, getAppointmentCounts, assignSitter, getAppointments, getServices, getSitters, markAppointmentComplete, rescheduleAppointment, shiftDate } from "../../../services/owner-dashboard/appointment-service";
import { DEFAULT_FILTERS } from "../../../constants/appointments/appointment";
import { RescheduleModal } from "./AppointmentRowActions";
import DeclineBookingPopup from "../../popup/DeclineBookingPopup";
import "../../../styles/owner-dashboard/appointments/Appointments.css";
import NewAppointmentButton from "../../action-button/NewAppointmentButton";

/** Renders appointments with role-aware columns and actions.
 * @param {Object} props Component props.
 * @param {Function} [props.onRequestCountChange] Receives the current pending-request count.
 * @param {"owner"|"employee"} [props.role="owner"] Viewer role controlling available appointment details.
 * @returns {JSX.Element} The appointments section.
 */
export default function Appointments({ onRequestCountChange, role = "owner" }) {
    const [sitters] = useState(getSitters);
    const [services] = useState(getServices);
    const [appointments, setAppointments] = useState(() => getAppointments({ tab: "all" }));
    const [activeTab, setActiveTab] = useState("all");
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [detailsId, setDetailsId] = useState(null);
    const [popup, setPopup] = useState(null);
    const [toast, setToast] = useState("");
    const counts = getAppointmentCounts(appointments);
    useEffect(() => { onRequestCountChange?.(counts.requests); }, [counts.requests, onRequestCountChange]);
    useEffect(() => { if (!toast) return undefined; const timer = setTimeout(() => setToast(""), 3000); return () => clearTimeout(timer); }, [toast]);
    const closeDetails = useCallback(() => setDetailsId(null), []);
    const closePopup = useCallback(() => setPopup(null), []);
    function updateAppointment(id, changes) { setAppointments((list) => list.map((a) => a.id === id ? { ...a, ...changes } : a)); }
    function finish(message) { setToast(message); setDetailsId(null); setPopup(null); }
    const handlers = {
        onAccept(a) { if (acceptAppointment(a.id).ok) { updateAppointment(a.id, { status: "confirmed" }); finish("Booking request accepted"); } },
        onDecline: (a) => { setDetailsId(null); setPopup({ mode: "decline", id: a.id }); },
        onComplete(a) { if (markAppointmentComplete(a.id).ok) { updateAppointment(a.id, { status: "completed" }); finish("Visit marked complete"); } },
        onReschedule: (a) => { setDetailsId(null); setPopup({ mode: "reschedule", id: a.id }); },
        onView: (a) => setDetailsId(a.id),
        onPriceChange(a, price) { if (a.status === "request") updateAppointment(a.id, { price }); },
        onSitterChange(a, value) { if (a.status === "request") { const sitter = value === "Unassigned" ? null : value; if (assignSitter(a.id, sitter).ok) updateAppointment(a.id, { sitter }); } },
        onCancel(a) { if (cancelAppointment(a.id).ok) { updateAppointment(a.id, { status: "cancelled" }); finish("Visit cancelled"); } },
    };
    function handleDeclineConfirm(message) { if (declineAppointment(popup.id, message).ok) { updateAppointment(popup.id, { status: "cancelled" }); finish("Booking request declined"); } }
    function handleRescheduleConfirm({ date, time }) { const a = appointments.find((item) => item.id === popup.id); if (!a || !rescheduleAppointment(a.id, { date, time }).ok) return; updateAppointment(a.id, { date, time, endDate: a.endDate ? shiftDate(a.endDate, a.date, date) : undefined }); finish("Appointment rescheduled"); }
    const visible = filterAppointments(appointments, activeTab, filters);
    const detailsAppointment = appointments.find((a) => a.id === detailsId);
    const popupAppointment = appointments.find((a) => a.id === popup?.id);
    return <section className="ap-page"><PageHeader title="Appointments" subtitle="Review new requests and keep track of every visit." actionButton={<NewAppointmentButton />} /><AppointmentFilter activeTab={activeTab} onTabChange={setActiveTab} counts={counts} filters={filters} onFiltersChange={setFilters} sitters={sitters} services={services} /><AppointmentTable appointments={visible} activeTab={activeTab} handlers={handlers} sitters={sitters} role={role} />{detailsAppointment && <AppointmentDetailsPopup appointment={detailsAppointment} sitters={sitters} onClose={closeDetails} onChange={(updated) => updateAppointment(updated.id, updated)} handlers={handlers} role={role} />}{popup?.mode === "decline" && popupAppointment && <DeclineBookingPopup appointment={popupAppointment} onClose={closePopup} onConfirm={handleDeclineConfirm} />}{popup?.mode === "reschedule" && popupAppointment && <RescheduleModal appointment={popupAppointment} onClose={closePopup} onConfirm={handleRescheduleConfirm} />}{toast && <div className="ap-toast" role="status"><span className="ap-toast-check" aria-hidden="true">✓</span>{toast}</div>}</section>;
}