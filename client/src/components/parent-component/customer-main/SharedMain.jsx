import CustomerMain from "./CustomerMain";

/**
 * Renders the shared customer-dashboard overview for the requested role.
 * @param {Object} props Dashboard props forwarded to the overview.
 * @param {string} [props.role="customer"] Role requesting the overview.
 * @returns {JSX.Element} The customer-dashboard overview.
 */
export default function SharedMain({ role = "customer", ...props }) {
    return <CustomerMain role={role} {...props} />;
}