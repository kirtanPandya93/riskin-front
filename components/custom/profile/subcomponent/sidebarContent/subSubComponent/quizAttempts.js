import React from 'react'
import DataTable from 'react-data-table-component';


const columns = [
    {
        name: 'Quiz',
        selector: row => row.date, 
        sortable: true,
        cell: row => (
            <div className='py-[10px]'>
                <div>{row.date}</div>
                <div className="text-sm text-gray-500">{row.description}</div>
                <div className="text-sm text-gray-500">Student: {row.student}</div>
            </div>
        ),
        grow: 3, 
    },
    {
        name: 'Qus',
        selector: row => row.questions,
        sortable: true,
        center: true, 
        width: '100px',
    },
    {
        name: 'TM',
        selector: row => row.totalMarks,
        sortable: true,
        center: true,
        width: '100px',
    },
    {
        name: 'CA',
        selector: row => row.correctAnswers,
        sortable: true,
        center: true,
        width: '100px',
    },
    {
        name: 'Result',
        selector: row => row.result,
        sortable: true,
        cell: row => (
            <span
                className={`px-2 py-1 rounded ${row.result === 'Pass' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
            >
                {row.result}
            </span>
        ),
        width: '100px',
    },
    {
        name: 'Actions',
        cell: row => (
            <div className="flex space-x-2">
                <button
                    aria-label='view'
                    className="text-blue-500 hover:text-blue-700"

                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                </button>
                <button
                    aria-label='edit'
                    className="text-yellow-500 hover:text-yellow-700"

                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.486Zm0 0L19.5 7.125" />
                    </svg>

                </button>
                <button
                    aria-label='delete'
                    className="text-red-500 hover:text-red-700"

                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>

                </button>
            </div>
        ),
        width: '150px',
        button: true, // Important for button cells

    },
];
const quizData = [
    {
        date: 'December 26, 2022',
        description: 'Write a short essay on yourself using the 5',
        student: 'John Doe',
        questions: 4,
        totalMarks: 8,
        correctAnswers: 4,
        result: 'Pass',
    },
    {
        date: 'December 26, 2022',
        description: 'Write a short essay on yourself using the 5',
        student: 'John Doe',
        questions: 4,
        totalMarks: 8,
        correctAnswers: 4,
        result: 'Fail',
    },
    {
        date: 'December 26, 2022',
        description: 'Write a short essay on yourself using the 5',
        student: 'John Doe',
        questions: 4,
        totalMarks: 8,
        correctAnswers: 4,
        result: 'Pass',
    },
    {
        date: 'December 26, 2022',
        description: 'Write a short essay on yourself using the 5',
        student: 'John Doe',
        questions: 4,
        totalMarks: 8,
        correctAnswers: 4,
        result: 'Fail',
    },

];

const QuizAttempts = () => {
    return (
        <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white  rounded-md shadow-md'>
            <p className='text-[24px] font-semibold text-black'>
                My Quiz Attempts
            </p>
            <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
            <DataTable
                columns={columns}
                data={quizData}
                pagination
                highlightOnHover
                striped
                responsive
                className="min-w-full" // Add a class for styling
            />
        </div>
    );
}

export default QuizAttempts;