import "../../styles/parent-component/StatusPill.css";

/**
 * Renders a small rounded status label with an optional icon.
 * @param {string} label Status text.
 * @param {string} icon Optional icon image URL.
 * @param {string} variant "neutral" (tan background) or "positive" (light brown background).
 * @returns {JSX.Element} The status pill.
 */
export default function StatusPill({ label, icon, variant = "neutral" }) {
    return (
        <span className={`status-pill status-pill-${variant}`}>
            {icon && <img src={icon} alt="" />}
            {label}
        </span>
    );
}
