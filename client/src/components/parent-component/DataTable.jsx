import "../../styles/parent-component/DataTable.css";

/**
 * Renders a table inside a rounded card, one row per item.
 * @param {{key: string, header: string, width: number, render: function(Object): JSX.Element}[]} columns Columns in display order.
 * @param {Object[]} rows Items to show, one per row.
 * @param {function(Object): (string|number)} getRowKey Returns a unique key for a row.
 * @param {string} emptyMessage Text shown when there are no rows.
 * @returns {JSX.Element} The data table.
 */
export default function DataTable({ columns, rows, getRowKey, emptyMessage = "Nothing to show yet." }) {
    return (
        <div className="data-table-card">
            <table className="data-table">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key} scope="col" style={{ width: column.width }}>{column.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="data-table-empty">{emptyMessage}</td>
                        </tr>
                    ) : (
                        rows.map((row) => (
                            <tr key={getRowKey(row)}>
                                {columns.map((column) => (
                                    <td key={column.key}>{column.render(row)}</td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
