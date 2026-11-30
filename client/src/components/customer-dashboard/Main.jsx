import SharedCustomerMain from "../parent-component/customer-main/SharedMain";

/** Renders the customer dashboard overview.
 * @param {Object} props Dashboard data and navigation callback forwarded to the shared overview.
 * @returns {JSX.Element} The customer dashboard overview.
 */
export default function Main(props) {
    return <SharedCustomerMain role="customer" {...props} />;
}