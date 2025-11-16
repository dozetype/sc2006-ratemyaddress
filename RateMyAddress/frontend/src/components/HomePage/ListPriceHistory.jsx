import React, { useEffect, useState } from "react";
import axios from "axios";

/**
 * Formats a number into Singapore Dollar currency string without decimal places.
 * @param {number|string} n - The number to format
 * @returns {string} Formatted currency string in SGD
 */
const fmtCurrency = (n) =>
  new Intl.NumberFormat("en-SG", { style: "currency", currency: "SGD", maximumFractionDigits: 0 }).format(Number(n));

/**
 * Formats the month string to remove ISO timestamp suffix for display.
 * Expected month format: "YYYY-MM-DDT00:00:00.000Z"
 * @param {string} m - The month string to format
 * @returns {string} Formatted month string without time portion
 */
const fmtMonth = (m) => m?.replace("T00:00:00.000Z", "") || m;

/**
 * ListPriceHistory component fetches and displays recent resale flat transaction history
 * filtered by streetName and optionally by block.
 *
 * Props:
 * @param {string} streetName - Name of the street to query flats for (required)
 * @param {string} block - Optional block number to filter flats
 */
function ListPriceHistory({ streetName, block }) {
    // State to hold array of flat transaction data
    const [flats, setFlats] = useState([]);

    // Holds any error message from the API request
    const [error, setError] = useState(null);

    // Effect triggers when streetName or block changes to fetch data
    useEffect(() => {
        if (!streetName) return; // Skip fetch if no streetName provided

        // Construct API URL, encoding URI components for safety
        let url = `http://localhost:3001/api/flats/${encodeURIComponent(streetName)}`;
        if (block) {
            url += `/${encodeURIComponent(block)}`;
        }
        
        // Perform GET request with axios
        axios
            .get(url)
            .then((response) => {
                // Sort received flat data by month descending (newest first)
                const sortedFlats = response.data.sort((a, b) => 
                    new Date(b.month) - new Date(a.month)
                );
                setFlats(sortedFlats);
            })
            .catch((error) => setError(error.message)); // Set error message on failure
    }, [streetName, block]);

    return (
        <div className="rounded-xl border bg-white shadow-sm p-4 sm:p-6">
            {/* Display error message in red if API call fails */}
            {error && <div className="text-red-600">Error: {error}</div>}

            {/* Show flat transaction list if data is loaded */}
            {flats.length > 0 && (
                <>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Resale Transactions</h3>
                    
                    <ul className="space-y-4">
                        {flats.map((flat) => (
                            <li
                                key={flat.id}
                                className="rounded-lg border bg-white p-4 sm:p-5 hover:shadow transition"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <div>
                                        {/* Display transaction month formatted */}
                                        <div className="text-xs text-gray-500">{fmtMonth(flat.month)}</div>

                                        {/* Display flat block and street */}
                                        <div className="text-base sm:text-lg font-semibold text-gray-900">
                                            {flat.block} {flat.street_name}
                                        </div>
                                    </div>

                                    {/* Show flat type badge */}
                                    <span className="inline-flex w-fit items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
                                        {flat.flat_type}
                                    </span>
                                </div>

                                {/* Transaction details grid: Price, Remaining lease, Storey range */}
                                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    <div className="rounded-md bg-gray-50 p-3">
                                        <div className="text-xs text-gray-500">Price</div>
                                        <div className="text-lg font-semibold text-gray-900">{fmtCurrency(flat.resale_price)}</div>
                                    </div>

                                    <div className="rounded-md bg-gray-50 p-3">
                                        <div className="text-xs text-gray-500">Remaining Lease</div>
                                        <div className="text-lg font-semibold text-gray-900">{flat.remaining_lease}</div>
                                    </div>

                                    <div className="rounded-md bg-gray-50 p-3">
                                        <div className="text-xs text-gray-500">Storey Range</div>
                                        <div className="text-lg font-semibold text-gray-900">{flat.storey_range ?? "—"}</div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {/* Show message if no flats found and no error */}
            {flats.length === 0 && streetName && !error && (
                <div className="text-gray-500">No flats found.</div>
            )}
        </div>
    );
}

export default ListPriceHistory;