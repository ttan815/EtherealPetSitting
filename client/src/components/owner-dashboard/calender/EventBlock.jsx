import { useState } from "react";
import AppointmentDetailsPopup from "../../popup/AppointmentDetailsPopup";
import { getCalendarAppointment } from "../../../services/owner-dashboard/calendar-service";

import "../../../styles/owner-dashboard/calender/Calender.css";

/**
 * Formats a date/time value into a 12-hour time.
 * @param {string} dateTime Appointment date and time
 * @returns {string} Formatted time
 */
function formatTime(dateTime) {
  const date = new Date(dateTime);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

/**
 * Renders an interactive calendar appointment event block.
 * @param {Object} props Event information and display configuration; props.role is "owner" or "admin"
 * @returns {JSX.Element|null} Rendered event block, or null without an event
 */
export default function EventBlock({
  event,
  role = "owner",
  view = "week",
  startHour = 8,
  hourHeight = 53
}) {
  const [showDetail, setShowDetail] = useState(false);

  if (!event) return null;

  const start = new Date(event.start);
  const end = new Date(event.end);

  const startMinutes =
    start.getHours() * 60 + start.getMinutes();

  const endMinutes =
    end.getHours() * 60 + end.getMinutes();

  const startOffset = startMinutes - startHour * 60;

  const duration = Math.max(
    15,
    endMinutes - startMinutes
  );

  const top = (startOffset / 60) * hourHeight;

  const height = Math.max(
    24,
    (duration / 60) * hourHeight
  );

  const isYourVisit = event.sitterId === "me";

  const eventClass = isYourVisit
    ? "event-block dark-event"
    : "event-block light-event";

  const time = formatTime(event.start);

  const isMonth = view === "month";

  const isTall = height >= 48;

  /**
   * Opens appointment details.
   * @param {React.MouseEvent} e Click event
   * @returns {void} Nothing
   */
  const openDetail = (e) => {
    e.stopPropagation();
    setShowDetail(true);
  };

  return (
    <>
      <div
        className={`${eventClass} ${view}-event`}
        style={
          isMonth
            ? {}
            : {
                top: `${top}px`,
                height: `${height}px`
              }
        }
        onClick={openDetail}
        role="button"
        tabIndex={0}
        aria-label={`View appointment for ${event.petName}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openDetail(e);
          }
        }}
      >

        <div className="event-content">

          <div className="event-time">
            {time}
          </div>

          <div className="event-pet-name">
            {event.petName}
          </div>

          {isTall && !isMonth && (
            <div className="event-service">
              {event.service}
            </div>
          )}

        </div>

      </div>

      {showDetail && (
        <AppointmentDetailsPopup
          appointment={getCalendarAppointment(event)}
          role={role}
          onClose={() => setShowDetail(false)}
        />
      )}
    </>
  );
}
