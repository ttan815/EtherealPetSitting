import { useState } from "react";
import AvailabilityToolbar from "./AvailabilityToolbar";
import { getAvailability, getAvailabilityOptions } from "../../../services/owner-dashboard/availability-service";
import { getCachedTempAuthSession } from "../../../services/auth/temp-auth-service";

export default function Availability() {
    // TODO: the backend should return only this admin's slots; the temporary data returns every slot
    const [slots] = useState(() => getAvailability({ role: "admin", adminId: getCachedTempAuthSession()?.email }));
    const [{ services }] = useState(getAvailabilityOptions);
    const [activeChip, setActiveChip] = useState("all");
    const [service, setService] = useState("all");

    return (
        <div>
            {/* TODO: header and notice banner go here (DT-376) */}
            <AvailabilityToolbar
                slots={slots}
                activeChip={activeChip}
                onChipChange={setActiveChip}
                service={service}
                onServiceChange={setService}
                services={services}
            />
            {/* TODO: availability table goes here, showing slots that match the active chip's status
                (see ADMIN_AVAILABILITY_CHIPS) and the selected service */}
        </div>
    );
}
