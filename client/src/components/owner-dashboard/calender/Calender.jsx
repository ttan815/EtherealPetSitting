import { useState } from "react";
import PageHeader from "../../parent-component/PageHeader";
import NewAppointmentButton from
  "../../action-button/NewAppointmentButton";
import CalendarBarUI from "./CalendarBarUI";
import DayView from "./DayView";
import WeekView from "./WeekView";
import MonthView from "./MonthView";

import "../../../styles/owner-dashboard/calender/Calender.css";

/**
 * Renders the calendar page and its selected calendar view, shared by the owner and admin dashboards.
 * @param {string} role Who is viewing, "owner" or "admin"; admins do not see owner only details.
 * @param {string} defaultSitterId Sitter selected when the page opens, "all" or a sitter id like "me".
 * @returns {JSX.Element} Rendered calendar page
 */
export default function Calender({ role = "owner", defaultSitterId = "all" }) {
  const [selectedDate, setSelectedDate] = useState(
    new Date()
  );

  const [view, setView] = useState("week");

  const [sitterId, setSitterId] = useState(defaultSitterId);

  // Increment this when an appointment is created,
  // updated, or deleted to refresh calendar events.
  const refreshKey = 0;

  return (
      <section>

          <PageHeader
            title="Calendar"
            subtitle="Every booked visit, by day and sitter."
            actionButton={<NewAppointmentButton/>}
          />

        <CalendarBarUI
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          view={view}
          setView={setView}
          sitterId={sitterId}
          setSitterId={setSitterId}
        />

        <div className="calendar-content">

          {view === "week" && (
            <WeekView
              selectedDate={selectedDate}
              sitterId={sitterId}
              refreshKey={refreshKey}
              role={role}
            />
          )}

          {view === "day" && (
            <DayView
              selectedDate={selectedDate}
              sitterId={sitterId}
              refreshKey={refreshKey}
              role={role}
            />
          )}

          {view === "month" && (
            <MonthView
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              setView={setView}
              sitterId={sitterId}
              refreshKey={refreshKey}
              role={role}
            />
          )}

        </div>

      </section>
  );
}
