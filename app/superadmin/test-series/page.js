'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DataTable from 'react-data-table-component';
import { 
    PiPlus, 
    PiPencilSimple, 
    PiTrash, 
    PiEye,
    PiToggleLeft,
    PiToggleRight,
    PiMagnifyingGlass,
    PiFilter,
    PiListChecks,
    PiChartBar,
    PiUsers
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { 
    useGetTestSeriesQuery, 
    useDeleteTestSeriesMutation,
    useToggleTestSeriesStatusMutation 
} from '@/app/lib/redux/features/test-series/testSeriesApiSlice';

const TestSeriesPage = () => {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState({
        status: '',
        difficulty: '',
        priceType: '',
        category: ''
    });
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    // API Queries
    const { data, isLoading, refetch } = useGetTestSeriesQuery({
        page,
        limit: perPage,
        search,
        ...filters
    });

    const [deleteTestSeries] = useDeleteTestSeriesMutation();
    const [toggleStatus] = useToggleTestSeriesStatusMutation();

    // Handle Delete
    const handleDelete = async (seriesId, title) => {
        if (window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
            try {
                await deleteTestSeries(seriesId).unwrap();
                toast.success('Test series deleted successfully');
                refetch();
            } catch (error) {
                toast.error(error?.data?.message || 'Failed to delete test series');
            }
        }
    };

    // Handle Status Toggle
    const handleToggleStatus = async (seriesId, currentStatus) => {
        try {
            const result = await toggleStatus(seriesId).unwrap();
            const newStatus = result?.testSeries?.status || result?.status;
            toast.success(`Test series ${currentStatus === 'published' || currentStatus === 'Published' ? 'unpublished' : 'published'} successfully`);
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to update status');
        }
    };

    // DataTable Columns
    const columns = [
        {
            name: 'Title',
            selector: row => row.title,
            sortable: true,
            grow: 2,
            cell: row => (
                <div className="py-2">
                    <div className="font-medium text-gray-900">{row.title}</div>
                    <div className="text-sm text-gray-500">
                        {row.category} • {row.totalTests} tests
                    </div>
                </div>
            )
        },
        {
            name: 'Associated Course',
            selector: row => row.associatedCourse?.title || 'Standalone',
            sortable: true,
            width: '180px',
            cell: row => (
                <div className="text-sm">
                    {row.associatedCourse ? (
                        <Link 
                            href={`/superadmin/courses/${row.associatedCourse._id}`}
                            className="text-blue-600 hover:underline"
                        >
                            {row.associatedCourse.title}
                        </Link>
                    ) : (
                        <span className="text-gray-500">Standalone</span>
                    )}
                </div>
            )
        },
        {
            name: 'Difficulty',
            selector: row => row.difficulty,
            sortable: true,
            width: '120px',
            cell: row => (
                <span className={`px-2 py-1 text-xs rounded-full ${
                    row.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                    row.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    row.difficulty === 'Advanced' ? 'bg-orange-100 text-orange-800' :
                    'bg-red-100 text-red-800'
                }`}>
                    {row.difficulty}
                </span>
            )
        },
        {
            name: 'Pricing',
            selector: row => row.pricing?.isFree,
            sortable: true,
            width: '120px',
            cell: row => (
                <div>
                    {row.pricing?.isFree ? (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                            Free
                        </span>
                    ) : (
                        <div>
                            <div className="font-medium">
                                {row.pricing?.currency === 'USD' ? '$' : '₹'}
                                {row.pricing?.price || 0}
                            </div>
                            {row.pricing?.discountedPrice > 0 && row.pricing?.discountedPrice < row.pricing?.price && (
                                <div className="text-xs text-gray-500 line-through">
                                    {row.pricing?.currency === 'USD' ? '$' : '₹'}
                                    {row.pricing?.discountedPrice}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )
        },
        {
            name: 'Status',
            selector: row => row.status,
            sortable: true,
            width: '100px',
            cell: row => {
                const status = row.status?.toLowerCase();
                const displayStatus = status === 'published' ? 'Published' :
                                    status === 'draft' ? 'Draft' :
                                    status === 'upcoming' ? 'Upcoming' :
                                    status === 'archived' ? 'Archived' :
                                    row.status;
                return (
                    <span className={`px-2 py-1 text-xs rounded-full ${
                        status === 'published' ? 'bg-green-100 text-green-800' :
                        status === 'draft' ? 'bg-gray-100 text-gray-800' :
                        status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        status === 'archived' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                    }`}>
                        {displayStatus}
                    </span>
                );
            }
        },
        {
            name: 'Stats',
            width: '150px',
            cell: row => (
                <div className="text-sm space-y-1">
                    <div className="flex items-center gap-1">
                        <PiUsers size={14} className="text-gray-400" />
                        <span className="text-gray-700">{row.enrollmentCount || 0} enrolled</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <PiListChecks size={14} className="text-gray-400" />
                        <span className="text-gray-700">{row.totalTests || 0} tests</span>
                    </div>
                </div>
            )
        },
        {
            name: 'Actions',
            cell: row => (
                <div className="flex gap-1">
                    <Link
                        href={`/superadmin/test-series/${row._id}`}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        title="View Details"
                    >
                        <PiEye size={18} />
                    </Link>
                    <Link
                        href={`/superadmin/test-series/${row._id}/edit`}
                        className="p-2 text-green-600 hover:bg-green-50 rounded"
                        title="Edit Test Series"
                    >
                        <PiPencilSimple size={18} />
                    </Link>
                    <Link
                        href={`/superadmin/test-series/${row._id}/tests`}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded"
                        title="Manage Tests"
                    >
                        <PiListChecks size={18} />
                    </Link>
                    {/* <Link
                        href={`/superadmin/test-series/${row._id}/analytics`}
                        className="p-2 text-orange-600 hover:bg-orange-50 rounded"
                        title="View Analytics"
                    >
                        <PiChartBar size={18} />
                    </Link> */}
                    <button
                        onClick={() => handleToggleStatus(row._id, row.status)}
                        className={`p-2 rounded ${
                            row.status?.toLowerCase() === 'published'
                                ? 'text-yellow-600 hover:bg-yellow-50'
                                : 'text-green-600 hover:bg-green-50'
                        }`}
                        title={row.status?.toLowerCase() === 'published' ? 'Unpublish' : 'Publish'}
                    >
                        {row.status?.toLowerCase() === 'published' ? <PiToggleRight size={18} /> : <PiToggleLeft size={18} />}
                    </button>
                    <button
                        onClick={() => handleDelete(row._id, row.title)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Delete Test Series"
                        disabled={row.enrollmentCount > 0}
                    >
                        <PiTrash size={18} />
                    </button>
                </div>
            ),
            width: '220px',
            ignoreRowClick: true,
            allowOverflow: true,
            button: true
        }
    ];

    // Custom styles for DataTable
    const customStyles = {
        headRow: {
            style: {
                backgroundColor: '#f9fafb',
                borderBottomWidth: '1px',
                borderBottomColor: '#e5e7eb',
                fontWeight: '600',
                fontSize: '0.875rem',
                color: '#374151'
            }
        },
        rows: {
            style: {
                '&:hover': {
                    backgroundColor: '#f9fafb',
                    cursor: 'pointer'
                }
            }
        }
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Test Series Management</h1>
                        <p className="text-sm text-gray-600 mt-1">Manage test series and practice tests</p>
                    </div>
                    <Link
                        href="/superadmin/test-series/create"
                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        <PiPlus size={18} />
                        <span>Create Test Series</span>
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {/* Search */}
                        <div className="md:col-span-2">
                            <div className="relative">
                                <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search test series..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Status Filter */}
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            value={filters.status}
                            onChange={(e) => setFilters({...filters, status: e.target.value})}
                        >
                            <option value="">All Status</option>
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="archived">Archived</option>
                        </select>

                        {/* Difficulty Filter */}
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            value={filters.difficulty}
                            onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
                        >
                            <option value="">All Difficulties</option>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Expert">Expert</option>
                        </select>

                        {/* Price Type Filter */}
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            value={filters.priceType}
                            onChange={(e) => setFilters({...filters, priceType: e.target.value})}
                        >
                            <option value="">All Types</option>
                            <option value="Free">Free</option>
                            <option value="Paid">Paid</option>
                            <option value="Bundled">Bundled</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Series</p>
                            <p className="text-2xl font-bold text-gray-900">{data?.pagination?.totalTestSeries || 0}</p>
                        </div>
                        <PiListChecks className="text-gray-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Published Series</p>
                            <p className="text-2xl font-bold text-green-600">
                                {data?.testSeries?.filter(ts => ts.status?.toLowerCase() === 'published').length || 0}
                            </p>
                        </div>
                        <PiToggleRight className="text-green-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Enrollments</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {data?.testSeries?.reduce((sum, ts) => sum + (ts.enrollmentCount || 0), 0) || 0}
                            </p>
                        </div>
                        <PiUsers className="text-blue-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Avg. Completion</p>
                            <p className="text-2xl font-bold text-purple-600">0%</p>
                        </div>
                        <PiChartBar className="text-purple-400" size={32} />
                    </div>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <DataTable
                    columns={columns}
                    data={data?.testSeries || []}
                    pagination
                    paginationServer
                    paginationTotalRows={data?.pagination?.totalTestSeries || 0}
                    onChangeRowsPerPage={(newPerPage) => setPerPage(newPerPage)}
                    onChangePage={(newPage) => setPage(newPage)}
                    progressPending={isLoading}
                    highlightOnHover
                    customStyles={customStyles}
                    noDataComponent={
                        <div className="py-12 text-center">
                            <p className="text-gray-500 mb-4">No test series found</p>
                            <Link
                                href="/superadmin/test-series/create"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                            >
                                <PiPlus size={18} />
                                <span>Create First Test Series</span>
                            </Link>
                        </div>
                    }
                />
            </div>
        </div>
    );
};

export default TestSeriesPage;