// components/InstructorCoursesTable.jsx
import React from 'react';
import DataTable from 'react-data-table-component';

// Helper function to render star ratings
const renderRatingStars = (rating) => {
    const totalStars = 5;
    const filledStars = Math.round(rating); // Round to nearest whole star for simplicity
    return (
        <div className="flex items-center">
            {[...Array(totalStars)].map((_, i) => (
                <svg
                    key={i}
                    fill="currentColor"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    className={`w-4 h-4 ${i < filledStars ? 'text-yellow-500' : 'text-gray-400'}`}
                    viewBox="0 0 24 24"
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
            ))}
        </div>
    );
};


const InstructorCoursesTable = ({ data }) => { 
    
    const columns = [
        {
            name: 'Course Title',
            selector: (row) => row.title,
            sortable: true,
            grow: 3, // Allow more space for title
            wrap: true,
        },
        {
            name: 'Status',
            selector: (row) => row.status,
            sortable: true,
            cell: (row) => (
                <span
                    className={`px-2 py-1 rounded text-xs font-semibold
                        ${row.status === 'Live' ? 'bg-green-100 text-green-800' : ''}
                        ${row.status === 'In Review' ? 'bg-yellow-100 text-yellow-800' : ''}
                        ${row.status === 'Draft' ? 'bg-gray-100 text-gray-800' : ''}
                        ${row.status === 'Rejected' ? 'bg-red-100 text-red-800' : ''}
                        ${row.status === 'Deactivated' ? 'bg-orange-100 text-orange-800' : ''}
                    `}
                >
                    {row.status}
                </span>
            ),
            width: '120px',
            center: true,
        },
        {
            name: 'Students',
            selector: (row) => row.enrolledStudents,
            sortable: true,
            center: true,
            width: '100px',
        },
        {
            name: 'Rating',
            selector: (row) => row.rating.average, // Sort by average rating
            sortable: true,
            cell: (row) => (
                <div className='flex flex-col items-center'>
                     {renderRatingStars(row.rating.average)}
                    <span className="text-xs text-gray-500 mt-1">({row.rating.count})</span>
                </div>
            ),
            width: '120px',
            center: true,
        },
        {
            name: 'Price',
            selector: (row) => row.price,
            sortable: true,
            cell: (row) => <span>{row.price === 0 ? 'Free' : `$${row.price.toFixed(2)}`}</span>,
            width: '100px',
            center: true,
        },
        {
            name: 'Last Updated',
            selector: (row) => row.lastUpdated,
            sortable: true,
            format: (row) => new Date(row.lastUpdated).toLocaleDateString(), // Format date
            width: '150px',
        },
        {
            name: 'Actions',
            cell: (row) => (
                <div className="flex space-x-1">
                    {/* Edit Button */}
                    <button
                        title="Edit Course"
                        className="text-blue-500 hover:text-blue-700 p-1"
                        onClick={() => console.log('Edit:', row.id)} // Placeholder action
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                        </svg>
                    </button>
                    {/* View/Stats Button */}
                     <button
                        title="View Details / Stats"
                        className="text-green-500 hover:text-green-700 p-1"
                        onClick={() => console.log('View:', row.id)} // Placeholder action
                    >
                       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                           <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                       </svg>
                    </button>
                     {/* Deactivate/Activate Button */}
                     <button
                        title={row.status === 'Deactivated' ? 'Activate Course' : 'Deactivate Course'}
                        className={`p-1 ${row.status === 'Deactivated' ? 'text-yellow-500 hover:text-yellow-700' : 'text-orange-500 hover:text-orange-700'}`}
                        onClick={() => console.log(row.status === 'Deactivated' ? 'Activate:' : 'Deactivate:', row.id)} // Placeholder action
                    >
                        {row.status === 'Deactivated' ? (
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1 0 12.728 0M12 3v9" />
                             </svg>

                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                        )}
                    </button>
                     {/* Delete Button (Use with caution!) */}
                     <button
                        title="Delete Course"
                        className="text-red-500 hover:text-red-700 p-1"
                        onClick={() => console.log('Delete:', row.id)} // Placeholder action - Add confirmation dialog in real app!
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                    </button>
                </div>
            ),
            button: true,
            ignoreRowClick: true,
            allowOverflow: true,
            width: '180px', // Adjust as needed for button spacing
        },
    ];
    const courseData = [
        {
            id: 'rmc001',
            title: 'Comprehensive Enterprise Risk Management (ERM)',
            status: 'Live', // Active and available course
            enrolledStudents: 1850,
            rating: { average: 4.6, count: 310 }, // Good rating, decent number of reviews
            price: 149.99,
            lastUpdated: '2025-02-20T08:30:00Z', // Fairly recent update
        },
        {
            id: 'rmc002',
            title: 'Cybersecurity Risk Frameworks (NIST & ISO 27001)',
            status: 'Live', // Hot topic, recently live
            enrolledStudents: 675,
            rating: { average: 4.8, count: 95 }, // High rating, fewer reviews as it's newer
            price: 199.00, // Specialized content, higher price
            lastUpdated: '2025-03-10T11:00:00Z', // Very recently updated
        },
        {
            id: 'rmc003',
            title: 'Operational Risk Modeling & Quantification',
            status: 'In Review', // Submitted, waiting for platform approval
            enrolledStudents: 0,
            rating: { average: 0, count: 0 }, // No ratings yet
            price: 175.00,
            lastUpdated: '2025-03-25T15:00:00Z', // Just submitted/updated
        },
        {
            id: 'rmc004',
            title: 'Project Risk Management Fundamentals for PMs',
            status: 'Draft', // Instructor is still working on it
            enrolledStudents: 0,
            rating: { average: 0, count: 0 },
            price: 79.99,
            lastUpdated: '2025-03-22T10:45:00Z', // Worked on recently
        },
        {
            id: 'rmc005',
            title: 'Introduction to Financial Risk Concepts (Free)',
            status: 'Live', // A free introductory course
            enrolledStudents: 5500, // Free courses often have high enrollment
            rating: { average: 4.2, count: 450 }, // Rating might be slightly lower for free content
            price: 0, // Free course
            lastUpdated: '2024-11-01T12:00:00Z', // Updated a while ago
        },
        {
            id: 'rmc006',
            title: 'Basic Risk Assessment (Older Version - Deactivated)',
            status: 'Deactivated', // Intentionally made unavailable by the instructor
            enrolledStudents: 350, // Past students might still be listed
            rating: { average: 3.8, count: 55 }, // Lower rating, older content
            price: 49.99, // Original price, but not purchasable
            lastUpdated: '2023-05-15T09:00:00Z', // Old update date
        },
        {
            id: 'rmc007',
            title: 'Supply Chain Risk Mitigation Strategies (Rejected)',
            status: 'Rejected', // Did not meet platform standards upon review
            enrolledStudents: 0,
            rating: { average: 0, count: 0 },
            price: 99.00, // Intended price
            lastUpdated: '2025-03-12T17:00:00Z', // Date of rejection or last edit before rejection
        },
         {
            id: 'rmc008',
            title: 'Compliance Risk in the Banking Sector',
            status: 'Live',
            enrolledStudents: 420,
            rating: { average: 4.5, count: 60 },
            price: 159.00,
            lastUpdated: '2024-12-18T10:00:00Z',
        },
    ];


    return (
        // Using the existing container structure you provided
        <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white rounded-md shadow-md'>
            <p className='text-[24px] font-semibold text-black'>
                My Courses
            </p>
            <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
            <DataTable
                columns={columns}
                data={data ?? courseData} // Use passed data if available, otherwise use sample
                pagination
                highlightOnHover
                striped
                responsive
                className="min-w-full rounded" // Added border for clarity
            />
        </div>
    );
};

export default InstructorCoursesTable; // Renamed export