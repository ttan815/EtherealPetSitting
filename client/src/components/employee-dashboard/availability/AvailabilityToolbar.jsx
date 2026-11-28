// Renders the status chips and services dropdown on the admin My Availability page (DT-377).
import FilterChips from "../../parent-component/FilterChips";
import Select from "../../parent-component/Select";
import { ADMIN_AVAILABILITY_CHIPS } from "../../../constants/availability/availability";
import "../../../styles/employee-dashboard/AvailabilityToolbar.css";

/**
 * Renders the All / Pending / From owner / Approved / Disapproved chips and the "All services" dropdown.
 * @param {Object[]} slots All availability slots, used for the chip counts.
 * @param {string} activeChip The selected chip key.
 * @param {function(string): void} onChipChange Called with the new chip key.
 * @param {string} service The selected service name, or "all".
 * @param {function(string): void} onServiceChange Called with the new service name.
 * @param {string[]} services Service names for the dropdown.
 * @returns {JSX.Element} The toolbar.
 */
export default function AvailabilityToolbar({ slots, activeChip, onChipChange, service, onServiceChange, services }) {
    // "Pending (1)": counts sit inside the label in this design
    const tabs = ADMIN_AVAILABILITY_CHIPS.map((chip) => ({
        id: chip.key,
        label: chip.showCount
            ? `${chip.label} (${slots.filter((slot) => slot.status === chip.status).length})`
            : chip.label,
    }));
    const serviceOptions = [
        { value: "all", label: "All services" },
        ...services.map((name) => ({ value: name, label: name })),
    ];

    return (
        <div className="availability-toolbar">
            <FilterChips
                tabs={tabs}
                activeTab={activeChip}
                onChange={onChipChange}
                label="Filter availability by status"
            />
            <Select value={service} onChange={onServiceChange} options={serviceOptions} label="Filter by service" />
        </div>
    );
}
