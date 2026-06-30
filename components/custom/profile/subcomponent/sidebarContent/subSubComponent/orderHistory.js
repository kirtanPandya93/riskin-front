// components/OrderHistoryTable.jsx
import React from 'react';
import DataTable from 'react-data-table-component';

const OrderHistory = ({ data }) => {
    const columns = [
        {
            name: 'Order ID',
            selector: (row) => row.orderId,
            sortable: true,
            cell: (row) => <div># {row.orderId}</div>, // Add the '#' prefix here
            grow: 1,
        },
        {
            name: 'Course Name',
            selector: (row) => row.courseName,
            sortable: true,
            grow: 2, // Allow Course Name to take more space
        },
        {
            name: 'Date',
            selector: (row) => row.date,
            sortable: true,
            grow: 1,
        },
        {
            name: 'Price',
            selector: (row) => row.price,
            sortable: true,
            cell: (row) => <span>$ {row.price}</span>, // Add the '$' prefix
            grow: 1,
        },
        {
            name: 'Status',
            selector: (row) => row.status,
            sortable: true,
            cell: (row) => (
                <span
                    className={`px-2 py-1 rounded
            ${row.status === 'Success' ? 'bg-green-100 text-green-800' : ''}
            ${row.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : ''}
            ${row.status === 'On Hold' ? 'bg-orange-100 text-orange-800' : ''}
            ${row.status === 'Canceled' ? 'bg-red-100 text-red-800' : ''}
          `}
                >
                    {row.status}
                </span>
            ),
            grow: 1,
        },
    ];
    const orderData = [
        {
          orderId: '5478',
          courseName: 'App Development',
          date: 'January 27, 2022',
          price: '100.99',
          status: 'Success',
        },
        {
          orderId: '4585',
          courseName: 'Graphic',
          date: 'May 27, 2022',
          price: '200.99',
          status: 'Processing',
        },
        {
          orderId: '9656',
          courseName: 'Graphic',
          date: 'March 27, 2022',
          price: '200.99',
          status: 'On Hold',
        },
        {
          orderId: '2045',
          courseName: 'Application',
          date: 'March 27, 2022',
          price: '200.99',
          status: 'Canceled',
        },
        {
          orderId: '5478',
          courseName: 'App Development',
          date: 'January 27, 2022',
          price: '100.99',
          status: 'Success',
        },
        {
          orderId: '4585',
          courseName: 'Graphic',
          date: 'May 27, 2022',
          price: '200.99',
          status: 'Processing',
        },
      ];

    return (
        <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white  rounded-md shadow-md'>
            <p className='text-[24px] font-semibold text-black'>
                Order History
            </p>
            <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
            <DataTable
                columns={columns}
                data={orderData}
                pagination
                highlightOnHover
                striped
                responsive
                className="min-w-full"
            />
        </div>
    );
};

export default OrderHistory;