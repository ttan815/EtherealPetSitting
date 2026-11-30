import { useEffect, useState } from "react";
import PageHeader from "../../parent-component/PageHeader";
import Button from "../../parent-component/Button";
import AvailabilityPopup from "../../popup/AdminAvailabilityPopup";
import {
    approveAvailability,
    disapproveAvailability,
    getAvailability,
    getAvailabilityOptions,
    removeAvailability,
    requestAvailability,
    updateAvailability,
} from "../../../services/owner-dashboard/availability-service";
import "../../../styles/owner-dashboard/availability/Availability.css";
import AvailabilityToolbar from "./AvailabilityToolbar";
import AvailabilityTable from "./OwnerAvailabilityTable";
import { getCachedTempAuthSession } from "../../../services/auth/temp-auth-service";
import { ADMIN_AVAILABILITY_CHIPS } from "../../../constants/availability/availability";
import "../../../styles/employee-dashboard/Availability.css";

/**
 * Renders an employee's availability requests and status with one filter toolbar and a table.
 * @param {Object} props Component props.
 * @param {string} [props.currentAdmin=""] Current employee display name.
 * @param {"employee"} [props.role="employee"] Role used to scope availability data.
 * @returns {JSX.Element} The employee availability section.
 */
export default function Availability({ currentAdmin = "", role = "employee" }) {
    const [slots, setSlots] = useState(() => getAvailability({ role, adminId: getCachedTempAuthSession()?.email }));
    const [{ services }] = useState(getAvailabilityOptions);
    const [activeChip, setActiveChip] = useState("all");
    const [service, setService] = useState("all");
    const [options] = useState(getAvailabilityOptions);
    const [requestOpen, setRequestOpen] = useState(false);
    const [toast, setToast] = useState("");
    const [popup, setPopup] = useState(null);

    useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(""), 3000);
        return () => clearTimeout(timer);
    }, [toast]);

    function handleRequestAvailability(data) {
        const savedRequest = requestAvailability(data);
        setSlots((previousSlots) => [savedRequest, ...previousSlots]);
        setRequestOpen(false);
        setToast("Availability request sent");
    }

    function replaceSlot(updated) {
        if (!updated) return;
        setSlots((previousSlots) => previousSlots.map((slot) =>
            String(slot.id) === String(updated.id) ? { ...slot, ...updated } : slot
        ));
    }

    function closePopup() {
        setPopup(null);
    }

    function handleSave(data) {
        const updated = updateAvailability(popup.slot.id, data);
        if (!updated) return;
        replaceSlot(updated);
        setToast("Availability updated · owner notified");
        closePopup();
    }

    function handleRemove() {
        const result = removeAvailability(popup.slot.id);
        if (!result.ok) return;
        setSlots((previousSlots) => previousSlots.filter((slot) => String(slot.id) !== String(popup.slot.id)));
        setToast("Availability removal requested");
        closePopup();
    }

    function handleDisapprove(reason) {
        const result = disapproveAvailability(popup.slot.id, reason);
        if (!result.ok) return;
        replaceSlot({ id: popup.slot.id, status: "disapproved", reason });
        setToast("Availability disapproved");
        closePopup();
    }

    const chipStatus = ADMIN_AVAILABILITY_CHIPS.find((chip) => chip.key === activeChip)?.status;
    const visibleSlots = slots.filter((slot) =>
        (!chipStatus || slot.status === chipStatus)
        && (service === "all" || slot.service === service)
    );
    const handlers = {
        onEdit: (slot) => setPopup({ mode: "edit", slot }),
        onCancelRequest: (slot) => {
            const result = removeAvailability(slot.id);
            if (!result.ok) return;
            setSlots((previousSlots) => previousSlots.filter((item) => String(item.id) !== String(slot.id)));
            setToast("Availability request cancelled");
        },
        onApprove: (slot) => {
            const result = approveAvailability(slot.id);
            if (!result.ok) return;
            replaceSlot({ id: slot.id, status: "approved" });
            setToast("Availability approved");
        },
        onDisapprove: (slot) => setPopup({ mode: "disapprove", slot }),
        onRequestRemoval: (slot) => setPopup({ mode: "remove", slot }),
        onRequestAgain: (slot) => setPopup({ mode: "edit", slot }),
    };

    return (
        <section className="av-page">
            <PageHeader
                title="My Availability"
                subtitle="Approve requests, add or edit availability, and assign customers."
                actionButton={(
                    <Button type="button" onClick={() => {
                        setToast("");
                        setRequestOpen(true);
                    }}>
                        Request availability
                    </Button>
                )}
            />

            <AvailabilityToolbar
                slots={slots}
                activeChip={activeChip}
                onChipChange={setActiveChip}
                service={service}
                onServiceChange={setService}
                services={services}
            />

            <AvailabilityTable slots={visibleSlots} handlers={handlers} />

            {requestOpen && (
                <AvailabilityPopup
                    mode="request"
                    currentAdmin={currentAdmin}
                    slots={slots}
                    options={options}
                    onClose={() => setRequestOpen(false)}
                    onSave={handleRequestAvailability}
                />
            )}

            {toast && <div className="av-toast" role="status">{toast}</div>}

            {popup && (
                <AvailabilityPopup
                    mode={popup.mode}
                    slot={popup.slot}
                    slots={slots}
                    options={options}
                    currentAdmin={currentAdmin}
                    onClose={closePopup}
                    onSave={handleSave}
                    onRemove={handleRemove}
                    onDisapprove={handleDisapprove}
                />
            )}
        </section>
    );
}