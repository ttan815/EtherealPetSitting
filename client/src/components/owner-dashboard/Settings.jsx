import SharedSettings from "../parent-component/settings/Settings";

/** Renders owner business settings.
 * @param {Object} props Props forwarded to the shared settings section.
 * @returns {JSX.Element} The owner settings section.
 */
export default function Settings(props) {
    return <SharedSettings role="owner" {...props} />;
}