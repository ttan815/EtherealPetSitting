import "../../styles/parent-component/Avatar.css";

// "Emma R." → "ER"
function getInitials(name = "") {
    return name.split(" ").filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

/**
 * Renders a round avatar with the person's initials.
 * @param {string} name Person's display name.
 * @param {string} className Extra class for sizing.
 * @returns {JSX.Element} The avatar.
 */
export default function Avatar({ name, className = "" }) {
    return (
        <span className={`avatar ${className}`} aria-hidden="true">
            {getInitials(name)}
        </span>
    );
}
