/**
 * Displays a status message after an availability action.
 * @param {Object} props Component props.
 * @param {string} props.message Message to display.
 * @returns {JSX.Element|null} The toast when a message is present.
 */
export default function Toast({ message }) {
    if (!message) return null;

    return (
        <div className="av-toast" role="status">
            <span className="av-toast-check" aria-hidden="true">✓</span>
            {message}
        </div>
    );
}