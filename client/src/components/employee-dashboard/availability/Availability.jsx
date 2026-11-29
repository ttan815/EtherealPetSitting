import { useEffect, useState } from "react";
import PageHeader from "../../parent-component/PageHeader";
import Button from "../../parent-component/Button";
import AvailabilityPopup from "../../popup/AdminAvailabilityPopup";
import {
    getAvailability,
    getAvailabilityOptions,
    requestAvailability,
} from "../../../services/owner-dashboard/availability-service";
import "../../../styles/owner-dashboard/availability/Availability.css";
import AvailabilityToolbar from "./AvailabilityToolbar";
import { getCachedTempAuthSession } from "../../../services/auth/temp-auth-service";

export default function Availability({ currentAdmin = "" }) {
    const [slots] = useState(() => getAvailability({ role: "admin", adminId: getCachedTempAuthSession()?.email }));
    const [{ services }] = useState(getAvailabilityOptions);
    const [activeChip, setActiveChip] = useState("all");
    const [service, setService] = useState("all");
    const [options] = useState(getAvailabilityOptions);
    const [requestOpen, setRequestOpen] = useState(false);
    const [toast, setToast] = useState("");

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

    const mySlots = slots.filter((slot) => slot.admin === currentAdmin);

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

            {mySlots.length === 0 ? (
                <p>You have no availability yet.</p>
            ) : (
                <table>
                    <caption>Availability for {currentAdmin}</caption>
                    <thead>
                        <tr>
                            <th scope="col">Service</th>
                            <th scope="col">Date</th>
                            <th scope="col">Time</th>
                            <th scope="col">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mySlots.map((slot) => (
                            <tr key={slot.id}>
                                <td>{slot.service}</td>
                                <td>{slot.date}</td>
                                <td>{slot.start} – {slot.end}</td>
                                <td>{slot.status.replaceAll("_", " ")}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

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
        </section>
    );
}
