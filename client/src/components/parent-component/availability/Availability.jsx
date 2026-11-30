import { useCallback, useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import Toast from "../Toast";
import OverviewHeader from "../OverviewHeader";
import OverviewCard from "../OverviewCard";
import AvailabilityFilter from "./AvailabilityFilter";
import AvailabilityTable from "./OwnerAvailabilityTable";
import AvailabilityPopup from "../../popup/AdminAvailabilityPopup";
import NewAppointmentButton from "../../action-button/NewAppointmentButton";
import { addAvailability, approveAvailability, assignCustomer, disapproveAvailability, getAvailability, getAvailabilityOptions, removeAvailability, updateAvailability } from "../../../services/owner-dashboard/availability-service";
import { DEFAULT_OWNER_AVAILABILITY_FILTERS } from "../../../constants/availability/availability";
import "../../../styles/owner-dashboard/availability/Availability.css";

import { AVAILABILITY_CHIPS } from "../../../constants/availability/availability";
function filterAvailability(slots, activeChip, filters) {
    const chip = AVAILABILITY_CHIPS.find((item) => item.key === activeChip);
    const search = filters.search.trim().toLowerCase();
    return slots.filter((slot) => (!chip?.status || slot.status === chip.status) && (!search || slot.admin.toLowerCase().includes(search)) && (filters.admin === "all" || slot.admin === filters.admin) && (filters.service === "all" || slot.service === filters.service));
}

function hoursBetween(start, end) { const [sh, sm] = start.split(":").map(Number); const [eh, em] = end.split(":").map(Number); return (eh * 60 + em - (sh * 60 + sm)) / 60; }

/** Renders the owner-facing availability management section.
 * @param {Object} props Component props.
 * @param {"owner"} [props.role="owner"] Viewer role.
 * @returns {JSX.Element} The availability section.
 */
export default function Availability({ role = "owner" }) {
    const [options] = useState(getAvailabilityOptions);
    const [slots, setSlots] = useState(() => getAvailability({ role, chip: "all" }));
    const [activeChip, setActiveChip] = useState("requests");
    const [filters, setFilters] = useState(DEFAULT_OWNER_AVAILABILITY_FILTERS);
    const [popup, setPopup] = useState(null);
    const [toast, setToast] = useState("");
    useEffect(() => { if (!toast) return undefined; const timer = setTimeout(() => setToast(""), 3000); return () => clearTimeout(timer); }, [toast]);
    const closePopup = useCallback(() => setPopup(null), []);
    function replaceSlot(updated) { setSlots((list) => list.map((slot) => slot.id === updated.id ? { ...slot, ...updated } : slot)); }
    const handlers = {
        onApprove(slot) { if (approveAvailability(slot.id).ok) { replaceSlot({ id: slot.id, status: "approved", reason: undefined }); setToast("Availability approved"); } },
        onDisapprove: (slot) => setPopup({ mode: "disapprove", slot }),
        onEdit: (slot) => setPopup({ mode: "edit", slot }),
        onRemove: (slot) => setPopup({ mode: "remove", slot }),
        onAssign: (slot) => setPopup({ mode: "assign", slot }),
    };
    function handleSave(data) { if (popup.mode === "add") { setSlots((list) => [addAvailability(data), ...list]); setToast("Availability added · admin notified"); } else { replaceSlot(updateAvailability(popup.slot.id, data)); setToast("Availability updated · admin notified"); } closePopup(); }
    function handleAssign(customer, pet) { const result = assignCustomer(popup.slot.id, customer.id, pet.id); if (!result.ok) return; replaceSlot({ id: popup.slot.id, customer: { id: customer.id, name: customer.name, pet: { id: pet.id, name: pet.name } } }); setToast("Customer assigned · admin notified"); closePopup(); }
    function handleRemove() { if (removeAvailability(popup.slot.id).ok) { setSlots((list) => list.filter((slot) => slot.id !== popup.slot.id)); setToast("Availability removed"); closePopup(); } }
    function handleDisapprove(reason) { if (disapproveAvailability(popup.slot.id, reason).ok) { replaceSlot({ id: popup.slot.id, status: "disapproved", reason }); setToast("Availability disapproved"); closePopup(); } }
    const visibleSlots = filterAvailability(slots, activeChip, filters);
    const approved = slots.filter((slot) => slot.status === "approved");
    const summary = [{ label: "Requests to review", value: slots.filter((slot) => slot.status === "pending").length, note: "Sent by your admins" }, { label: "Awaiting admin", value: slots.filter((slot) => slot.status === "awaiting_admin").length, note: "Your changes, not confirmed yet" }, { label: "Approved hours", value: approved.reduce((sum, slot) => sum + hoursBetween(slot.start, slot.end), 0), note: "Showing on the booking page" }, { label: "Open for booking", value: approved.filter((slot) => !slot.customer).length, note: "Approved slots with no customer" }];
    return <section className="av-page"><PageHeader title="Availability" subtitle="Review the times your admins send. Only approved times appear on the booking page." actionButton={<NewAppointmentButton />} /><OverviewHeader>{summary.map(({ label, note, value }) => <OverviewCard key={label} icon="" title={label} subtitle={note} number={value} />)}</OverviewHeader><AvailabilityFilter slots={slots} activeChip={activeChip} onChipChange={setActiveChip} filters={filters} onFiltersChange={setFilters} admins={options.admins} services={options.services} /><AvailabilityTable slots={visibleSlots} handlers={handlers} />{popup && <AvailabilityPopup mode={popup.mode} slot={popup.slot} slots={slots} options={options} onClose={closePopup} onSave={handleSave} onAssign={handleAssign} onRemove={handleRemove} onDisapprove={handleDisapprove} />}<Toast message={toast} /></section>;
}