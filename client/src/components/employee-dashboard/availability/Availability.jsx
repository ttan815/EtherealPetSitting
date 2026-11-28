import { useState } from "react";
import AvailabilityToolbar from "./AvailabilityToolbar";
import AvailabilityTable from "./AvailabilityTable";
import { getAvailability, getAvailabilityOptions } from "../../../services/owner-dashboard/availability-service";
import { getCachedTempAuthSession } from "../../../services/auth/temp-auth-service";
import { ADMIN_AVAILABILITY_CHIPS } from "../../../constants/availability/availability";
import "../../../styles/employee-dashboard/Availability.css";

export default function Availability() {
    // TODO: the backend should return only this admin's slots; the temporary data returns every slot
    const [slots] = useState(() => getAvailability({ role: "admin", adminId: getCachedTempAuthSession()?.email }));
    const [{ services }] = useState(getAvailabilityOptions);
    const [activeChip, setActiveChip] = useState("all");
    const [service, setService] = useState("all");

    const chipStatus = ADMIN_AVAILABILITY_CHIPS.find((chip) => chip.key === activeChip)?.status;
    const visibleSlots = slots.filter((slot) =>
        (!chipStatus || slot.status === chipStatus) &&
        (service === "all" || slot.service === service)
    );

    // TODO: wire up the row buttons in the action tickets:
    // onEdit, onCancelRequest, onApprove, onDisapprove, onRequestRemoval, onRequestAgain
    const handlers = {};

    return (
        <div className="admin-availability">
            {/* TODO: header and notice banner go here (DT-376) */}
            <AvailabilityToolbar
                slots={slots}
                activeChip={activeChip}
                onChipChange={setActiveChip}
                service={service}
                onServiceChange={setService}
                services={services}
            />
            <AvailabilityTable slots={visibleSlots} handlers={handlers} />
        </div>
    );
}
