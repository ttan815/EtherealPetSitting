// Renders the availability table on the admin My Availability page (DT-378).
import DataTable from "../../parent-component/DataTable";
import StatusPill from "../../parent-component/StatusPill";
import Button from "../../form/Button";
import { formatTime } from "../../../services/owner-dashboard/appointment-service";
import { ADMIN_AVAILABILITY_STATUS_LABELS } from "../../../constants/availability/availability";
import dotIcon from "../../../assets/icons/dot-attention.svg";
import "../../../styles/employee-dashboard/AvailabilityTable.css";

// Pill color for each status
const STATUS_VARIANTS = {
    pending: "wait",
    awaiting_admin: "attention",
    approved: "success",
    disapproved: "danger",
};

function formatDate(iso) {
    const [year, month, day] = iso.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Buttons for each status: [label, button variant, handler name]
const STATUS_ACTIONS = {
    pending: [["Edit", "outline", "onEdit"], ["Cancel request", "danger", "onCancelRequest"]],
    awaiting_admin: [["Approve", "primary", "onApprove"], ["Disapprove", "danger", "onDisapprove"]],
    approved: [["Request removal", "outline", "onRequestRemoval"]],
    disapproved: [["Request again", "outline", "onRequestAgain"]],
};

const COLUMNS = [
    {
        key: "date",
        header: "Date & time",
        width: 160,
        render: (slot) => (
            <div className="availability-cell">
                <span className="availability-cell-main">{formatDate(slot.date)}</span>
                <span className="availability-cell-sub">{formatTime(slot.start)} – {formatTime(slot.end)}</span>
            </div>
        ),
    },
    {
        key: "service",
        header: "Service",
        width: 140,
        render: (slot) => <StatusPill label={slot.service} variant="tag" />,
    },
    {
        key: "customer",
        header: "Customer / Pet",
        width: 170,
        render: (slot) => {
            if (!slot.customer) {
                return (
                    <div className="availability-cell availability-cell-open">
                        <span className="availability-cell-main">Open for booking</span>
                        <span className="availability-cell-sub">Customers choose it</span>
                    </div>
                );
            }
            const petName = slot.customer.pet?.name || slot.pet?.name;
            return (
                <div className="availability-cell">
                    <span className="availability-cell-main">{slot.customer.name}</span>
                    {petName && <span className="availability-cell-sub">{petName}</span>}
                </div>
            );
        },
    },
    {
        key: "price",
        header: "Price",
        width: 70,
        render: (slot) => <span className="availability-cell-main">${slot.price}</span>,
    },
    {
        key: "status",
        header: "Status",
        width: 160,
        render: (slot) => (
            <div className="availability-cell availability-cell-status">
                <StatusPill
                    label={ADMIN_AVAILABILITY_STATUS_LABELS[slot.status]}
                    variant={STATUS_VARIANTS[slot.status]}
                    icon={slot.status === "awaiting_admin" ? dotIcon : undefined}
                />
                {slot.status === "awaiting_admin" && (
                    <span className="availability-cell-note">
                        {slot.ownerChange ? `From owner · ${slot.ownerChange}` : "From owner"}
                    </span>
                )}
            </div>
        ),
    },
];

/**
 * Renders one row per availability slot with the status pill and the buttons for that status.
 * @param {Object[]} slots The slots to show (already filtered).
 * @param {Object<string, function(Object): void>} handlers Button callbacks: onEdit, onCancelRequest, onApprove, onDisapprove, onRequestRemoval, onRequestAgain.
 * @returns {JSX.Element} The availability table.
 */
export default function AvailabilityTable({ slots, handlers = {} }) {
    const columns = [
        ...COLUMNS,
        {
            key: "actions",
            header: "Actions",
            width: 306,
            render: (slot) => (
                <div className="availability-actions">
                    {(STATUS_ACTIONS[slot.status] || []).map(([label, variant, handlerName]) => (
                        <Button
                            key={label}
                            type="button"
                            variant={variant}
                            className="button-small"
                            onClick={() => handlers[handlerName]?.(slot)}
                        >
                            {label}
                        </Button>
                    ))}
                </div>
            ),
        },
    ];

    return (
        <DataTable
            columns={columns}
            rows={slots}
            getRowKey={(slot) => slot.id}
            emptyMessage="No availability matches these filters."
        />
    );
}
