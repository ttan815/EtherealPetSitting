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
import AvailabilityTable from "./AvailabilityTable";
import { getCachedTempAuthSession } from "../../../services/auth/temp-auth-service";
import { ADMIN_AVAILABILITY_CHIPS } from "../../../constants/availability/availability";
import "../../../styles/employee-dashboard/Availability.css";

export default function Availability({ currentAdmin = "" }) {
    const [slots, setSlots] = useState(() => getAvailability({ role: "admin", adminId: getCachedTempAuthSession()?.email }));
    const [{ services }] = useState(getAvailabilityOptions);
    const [activeChip, setActiveChip] = useState("all");
    const [service, setService] = useState("all");
    const [options] = useState(getAvailabilityOptions);
    const [requestOpen, setRequestOpen] = useState(false);
    const [toast, setToast] = useState("");
    const [popup, setPopup] = useState(null);

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => setToast(""), 3000);
        return () => clearTimeout(timer);
    }, [toast]);

    function handleRequestAvailability(data) {
        const savedRequest = requestAvailability(data);
        setSlots((previousSlots) => [savedRequest, ...previousSlots]);
        setRequestOpen(false);
        setToast("Availability request sent");
    }

    const chipStatus = ADMIN_AVAILABILITY_CHIPS.find((chip) => chip.key === activeChip)?.status;
    const visibleSlots = slots.filter((slot) =>
        (!chipStatus || slot.status === chipStatus) &&
        (service === "all" || slot.service === service)
    );


    function replaceSlot(updated) {
        if (!updated) return;
        setSlots((previousSlots) => previousSlots.map((slot) =>
            String(slot.id) === String(updated.id) ? { ...slot, ...updated } : slot
        ));
    }

    function closePopup() {
        setPopup(null);
    }

    // Keep callback names aligned with AvailabilityTable's status-specific actions.
    const handlers = {
        onEdit: (slot) => setPopup({ mode: "edit", slot }),
        onCancelRequest: (slot) => {
            const result = removeAvailability(slot.id);
            if (!result.ok) return;
            setSlots((previousSlots) => previousSlots.filter((item) => String(item.id) !== String(slot.id)));
            setToast("Availability request cancelled");
        },
        onApprove(slot) {
            const result = approveAvailability(slot.id);
            if (!result.ok) return;
            replaceSlot({ id: slot.id, status: "approved", reason: undefined });
            setToast("Availability approved");
        },
        onDisapprove: (slot) => setPopup({ mode: "disapprove", slot }),
        onRequestRemoval: (slot) => setPopup({ mode: "remove", slot }),
        onRequestAgain: (slot) => setPopup({ mode: "edit", slot }),
    };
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
            setSlots((list) => list.filter((s) => s.id !== popup.slot.id));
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

    return (
        <section className="av-page">
            

            <PageHeader
                title="My Availability"
                actionButton={
                    <Button
                        type="button"
                        onClick={() => {
                            setToast("");
                            setRequestOpen(true);
                        }}
                    >
                        Request availability
                    </Button>
                }
            />

            <AvailabilityToolbar
                slots={slots}
                activeChip={activeChip}
                onChipChange={setActiveChip}
                service={service}
                onServiceChange={setService}
                services={services}
            />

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
            
            <AvailabilityTable slots={visibleSlots} handlers={handlers} />
        </section>
            
    );
}
