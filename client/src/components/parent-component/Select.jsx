import chevronIcon from "../../assets/icons/chevron-down-small.svg";
import "../../styles/parent-component/Select.css";

/**
 * Renders a styled dropdown with a chevron.
 * @param {string} value The selected option value.
 * @param {function(string): void} onChange Called with the new value when the selection changes.
 * @param {{value: string, label: string}[]} options Options in display order.
 * @param {string} label Accessible name for the dropdown.
 * @param {string} className Extra class for sizing.
 * @returns {JSX.Element} The dropdown.
 */
export default function Select({ value, onChange, options, label, className = "" }) {
    return (
        <span className={`select ${className}`}>
            <select className="select-input" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            <img className="select-chevron" src={chevronIcon} alt="" />
        </span>
    );
}
