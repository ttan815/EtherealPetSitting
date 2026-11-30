import { useState } from "react";
import PageHeader from "../PageHeader";
import NewAppointmentButton from "../../action-button/NewAppointmentButton";
import CalendarBarUI from "./CalendarBarUI";
import DayView from "./DayView";
import WeekView from "./WeekView";
import MonthView from "./MonthView";
import "../../../styles/owner-dashboard/calender/Calender.css";

/** Renders the shared day, week, or month calendar.
 * @param {Object} props Component props.
 * @param {"owner"|"employee"} [props.role="owner"] Viewer role used to scope calendar entries.
 * @param {string} [props.defaultSitterId="all"] Initial sitter filter.
 * @returns {JSX.Element} The calendar section.
 */
export default function Calender({ role = "owner", defaultSitterId = "all" }) {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [view, setView] = useState("week");
    const [sitterId, setSitterId] = useState(defaultSitterId);
    const refreshKey = 0;
    return <section><PageHeader title="Calendar" subtitle="Every booked visit, by day and sitter." actionButton={<NewAppointmentButton />} /><CalendarBarUI selectedDate={selectedDate} setSelectedDate={setSelectedDate} view={view} setView={setView} sitterId={sitterId} setSitterId={setSitterId} /><div className="calendar-content">{view === "week" && <WeekView selectedDate={selectedDate} sitterId={sitterId} refreshKey={refreshKey} role={role} />}{view === "day" && <DayView selectedDate={selectedDate} sitterId={sitterId} refreshKey={refreshKey} role={role} />}{view === "month" && <MonthView selectedDate={selectedDate} setSelectedDate={setSelectedDate} setView={setView} sitterId={sitterId} refreshKey={refreshKey} role={role} />}</div></section>;
}