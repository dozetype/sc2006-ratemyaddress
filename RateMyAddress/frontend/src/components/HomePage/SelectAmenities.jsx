import { useState, useRef, useEffect } from "react";
import { amenityTypes, amenityTypeEmojis } from "../../utils/amenities_helper";

const SelectAmenities = ({
    onChange,
    clearSearch,
    selectedAmenityTypes,
    disabled,
}) => {
    const [selectedTypes, setSelectedTypes] = useState(
        selectedAmenityTypes || [],
    );
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef();

    useEffect(() => {
        if (selectedAmenityTypes) {
            setSelectedTypes(selectedAmenityTypes);
        }
    }, [selectedAmenityTypes]);

    useEffect(() => {
        if (clearSearch) setSelectedTypes([]);
    }, [clearSearch]);

    const toggleAmenity = (amenity) => {
        if (selectedTypes.includes(amenity)) {
            const newSelected = selectedTypes.filter(
                (item) => item !== amenity,
            );
            setSelectedTypes(newSelected);
            onChange(newSelected);
        } else if (selectedTypes.length < 3) {
            const newSelected = [...selectedTypes, amenity];
            setSelectedTypes(newSelected);
            onChange(newSelected);
        } else {
            alert("Only can select up to 3");
        }
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative w-64" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full px-1 py-1 border rounded bg-white text-center hover:cursor-pointer"
            >
                {selectedTypes.length > 0
                    ? selectedTypes
                          .map(
                              (type) =>
                                  type.charAt(0).toUpperCase() +
                                  type.slice(1).toLowerCase(),
                          )
                          .join(" | ")
                    : "Select up to 3 amenities"}
            </button>

            {/* Dropdown container with smooth roll-down */}
            <div
                className={`absolute z-10 mt-1 w-full bg-white border rounded shadow overflow-hidden transition-all duration-300 ease-in-out ${
                    open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                }`}
            >
                <div className="overflow-auto max-h-60">
                    {Object.keys(amenityTypes).map((amenity) => (
                        <label
                            key={amenity}
                            className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100"
                        >
                            <input
                                type="checkbox"
                                disabled={
                                    disabled ||
                                    (!selectedTypes.includes(amenity) &&
                                        selectedTypes.length >= 3)
                                }
                                checked={selectedTypes.includes(amenity)}
                                onChange={() => toggleAmenity(amenity)}
                                className="mr-2 hover:cursor-pointer"
                            />
                            <span className="capitalize">{amenity +" "+ amenityTypeEmojis[amenity]}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SelectAmenities;
