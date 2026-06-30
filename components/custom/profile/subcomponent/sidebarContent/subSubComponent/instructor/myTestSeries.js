// components/MyTestSeriesTable.jsx
import React from 'react';
import DataTable from 'react-data-table-component';

// Icons for Actions (replace with your actual icon components or SVGs if preferred)
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" /></svg>;
const ManageTestsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z" /></svg>;
const StatsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 0 1 3 21v-7.875ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>;
const DeactivateIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>;
const ActivateIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1 0 12.728 0M12 3v9" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>;


const MyTestSeries = ({ data }) => {

    // --- Define Columns Relevant for Test Series ---
    const columns = [
        {
            name: 'Test Series Title',
            selector: (row) => row.title,
            sortable: true,
            grow: 5,
            wrap: true,
        },
        {
            name: 'Course',
            selector: (row) => row.associatedCourse,
            sortable: true,
            cell: (row) => <p className='py-2'>{row.associatedCourse}</p> || <span className="text-gray-400">N/A</span>,
            grow: 5,
            wrap: true,
        },
        {
            name: '# Tests',
            selector: (row) => row.numberOfTests,
            sortable: true,
            center: true,
            width: '100px',
        },
        {
            name: '# Qs',
            selector: (row) => row.totalQuestions,
            sortable: true,
            center: true,
            width: '80px',
        },
        {
            name: 'Status',
            selector: (row) => row.status,
            sortable: true,
            cell: (row) => (
                <span
                    className={`px-2 py-1 rounded text-xs font-semibold
                        ${row.status === 'Live' ? 'bg-green-100 text-green-800' : ''}
                        ${row.status === 'Draft' ? 'bg-gray-100 text-gray-800' : ''}
                        ${row.status === 'In Review' ? 'bg-yellow-100 text-yellow-800' : ''}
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
            name: 'Attempts',
            selector: (row) => row.totalAttempts,
            sortable: true,
            center: true,
            width: '120px',
        },
        {
            name: 'Avg. Score',
            selector: (row) => row.averageScore,
            sortable: true,
            cell: (row) => (
                row.totalAttempts > 0 ? `${row.averageScore.toFixed(1)}%` : <span className="text-gray-400">N/A</span>
            ),
            center: true,
            width: '120px',
        },
        {
            name: 'Price',
            selector: (row) => row.price,
            sortable: true,
            cell: (row) => (
                row.price === null ? <span className="text-gray-500">Bundled</span> // Included with course
                    : row.price === 0 ? 'Free'
                        : `$${row.price.toFixed(2)}`
            ),
            center: true,
            width: '100px',
        },
        {
            name: 'Last Updated',
            selector: (row) => row.lastUpdated,
            sortable: true,
            format: (row) => new Date(row.lastUpdated).toLocaleDateString(),
            width: '150px',
        },
        {
            name: 'Actions',
            cell: (row) => (
                <div className="flex space-x-1">
                    {/* Edit Series Details */}
                    <button title="Edit Series Details" className="text-blue-500 hover:text-blue-700 p-1" onClick={() => console.log('Edit Series:', row.id)}><EditIcon /></button>
                    {/* Manage Tests within Series */}
                    <button title="Manage Tests" className="text-purple-500 hover:text-purple-700 p-1" onClick={() => console.log('Manage Tests:', row.id)}><ManageTestsIcon /></button>
                    {/* View Results/Stats */}
                    <button title="View Results/Stats" className="text-green-500 hover:text-green-700 p-1" onClick={() => console.log('View Stats:', row.id)}><StatsIcon /></button>
                    {/* Deactivate/Activate */}
                    <button title={row.status === 'Deactivated' ? 'Activate Series' : 'Deactivate Series'} className={`p-1 ${row.status === 'Deactivated' ? 'text-yellow-500 hover:text-yellow-700' : 'text-orange-500 hover:text-orange-700'}`} onClick={() => console.log(row.status === 'Deactivated' ? 'Activate:' : 'Deactivate:', row.id)}>
                        {row.status === 'Deactivated' ? <ActivateIcon /> : <DeactivateIcon />}
                    </button>
                    {/* Delete (Use with caution!) */}
                    <button title="Delete Series" className="text-red-500 hover:text-red-700 p-1" onClick={() => console.log('Delete:', row.id)}><DeleteIcon /></button>
                </div>
            ),
            button: true,
            ignoreRowClick: true,
            allowOverflow: true,
            width: '220px', // Wider for more actions
        },
    ];

    // --- Sample Data for Instructor's Test Series (Risk Management Themed) ---
    const testSeriesData = [
        {
            id: 'ts001',
            title: 'ERM Final Assessment Pack',
            associatedCourse: 'Comprehensive Enterprise Risk Management (ERM)',
            numberOfTests: 5,
            totalQuestions: 150,
            status: 'Live',
            totalAttempts: 2850,
            averageScore: 72.5,
            price: null, // Bundled with the course
            lastUpdated: '2025-02-25T10:00:00Z',
        },
        {
            id: 'ts002',
            title: 'Cybersecurity Risk Practice Questions',
            associatedCourse: 'Cybersecurity Risk Frameworks (NIST & ISO 27001)',
            numberOfTests: 8,
            totalQuestions: 200,
            status: 'Live',
            totalAttempts: 980,
            averageScore: 81.0,
            price: 49.99, // Sold separately or as addon
            lastUpdated: '2025-03-11T14:30:00Z',
        },
        {
            id: 'ts003',
            title: 'Operational Risk Scenarios - Quiz Set',
            associatedCourse: null, // Standalone test series
            numberOfTests: 3,
            totalQuestions: 60,
            status: 'Draft',
            totalAttempts: 0,
            averageScore: 0,
            price: 29.99,
            lastUpdated: '2025-03-24T09:15:00Z',
        },
        {
            id: 'ts004',
            title: 'Project Risk Management - Midterm & Final',
            associatedCourse: 'Project Risk Management Fundamentals for PMs',
            numberOfTests: 2,
            totalQuestions: 100,
            status: 'In Review', // Linked to course under review perhaps
            totalAttempts: 0,
            averageScore: 0,
            price: null, // Bundled
            lastUpdated: '2025-03-23T11:00:00Z',
        },
        {
            id: 'ts005',
            title: 'Financial Risk Quick Checks (Free)',
            associatedCourse: 'Introduction to Financial Risk Concepts (Free)',
            numberOfTests: 10,
            totalQuestions: 50, // Short quizzes
            status: 'Live',
            totalAttempts: 8500,
            averageScore: 65.2,
            price: 0, // Free
            lastUpdated: '2024-11-05T12:00:00Z',
        },
        {
            id: 'ts006',
            title: 'Old Risk Assessment Drills (Deactivated)',
            associatedCourse: 'Basic Risk Assessment (Older Version - Deactivated)',
            numberOfTests: 4,
            totalQuestions: 80,
            status: 'Deactivated',
            totalAttempts: 410, // Past attempts
            averageScore: 58.9,
            price: null, // Bundled with deactivated course
            lastUpdated: '2023-06-01T09:00:00Z',
        },
    ];

    return (
        <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white rounded-md shadow-md'>
            <p className='text-[24px] font-semibold text-black'>
                My Test Series
            </p>
            <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
            <DataTable
                columns={columns}
                data={data ?? testSeriesData}
                pagination
                highlightOnHover
                striped
                responsive
                className="min-w-full rounded"
            />
        </div>
    );
};

export default MyTestSeries; 