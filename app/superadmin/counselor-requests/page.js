'use client';

import React, { useState } from 'react';
import {
    PiPhoneCall,
    PiEnvelope,
    PiUser,
    PiCalendar,
    PiCheckCircle,
    PiXCircle,
    PiClock,
    PiSpinnerGap,
    PiMagnifyingGlass,
    PiCurrencyInr,
    PiFileText,
    PiArrowCounterClockwise
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';

const CounselorRequestsPage = () => {
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [notes, setNotes] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    // Fetch requests on mount and when filters change
    React.useEffect(() => {
        fetchRequests();
    }, [selectedStatus, searchTerm, currentPage]);

    const fetchRequests = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem('superAdminToken');

            const queryParams = new URLSearchParams({
                status: selectedStatus,
                page: currentPage,
                limit: 20,
                ...(searchTerm && { search: searchTerm })
            });

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/superadmin/counselor-requests?${queryParams}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                setRequests(data.requests);
                setTotalPages(data.pages);
            } else {
                toast.error(data.message || 'Failed to fetch requests');
            }
        } catch (error) {
            console.error('Error fetching requests:', error);
            toast.error('Failed to fetch counselor requests');
        } finally {
            setIsLoading(false);
        }
    };

    const handleApprove = async () => {
        if (!selectedRequest) return;

        try {
            setIsProcessing(true);
            const token = localStorage.getItem('superAdminToken');

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/superadmin/counselor-requests/${selectedRequest.requestId}/approve`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ notes })
                }
            );

            const data = await response.json();

            if (response.ok) {
                toast.success('Request approved and enrollment created!');
                setShowApproveModal(false);
                setSelectedRequest(null);
                setNotes('');
                fetchRequests();
            } else {
                toast.error(data.message || 'Failed to approve request');
            }
        } catch (error) {
            console.error('Error approving request:', error);
            toast.error('Failed to approve request');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleMarkAsContacted = async (requestId) => {
        try {
            const token = localStorage.getItem('superAdminToken');

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/superadmin/counselor-requests/${requestId}/contacted`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ notes: 'Contacted via phone' })
                }
            );

            if (response.ok) {
                toast.success('Marked as contacted');
                fetchRequests();
            } else {
                toast.error('Failed to update status');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to update status');
        }
    };

    const handleReject = async (requestId) => {
        const reason = prompt('Enter rejection reason (optional):');

        try {
            const token = localStorage.getItem('superAdminToken');

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/superadmin/counselor-requests/${requestId}/reject`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ reason: reason || 'Request rejected' })
                }
            );

            if (response.ok) {
                toast.success('Request rejected');
                fetchRequests();
            } else {
                toast.error('Failed to reject request');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to reject request');
        }
    };

    const handleRevokeEnrollment = async (requestId) => {
        if (!confirm('Are you sure you want to revoke this enrollment? The user will lose access to the test series.')) {
            return;
        }

        try {
            const token = localStorage.getItem('superAdminToken');

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/superadmin/counselor-requests/${requestId}/revoke`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                toast.success('Enrollment revoked successfully');
                setShowDetailsModal(false);
                fetchRequests();
            } else {
                toast.error(data.message || 'Failed to revoke enrollment');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to revoke enrollment');
        }
    };

    const openDetailsModal = (request) => {
        setSelectedRequest(request);
        setShowDetailsModal(true);
    };

    const handleReopenRequest = async (requestId) => {
        try {
            const token = localStorage.getItem('superAdminToken');

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/superadmin/counselor-requests/${requestId}/reopen`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                toast.success('Request reopened successfully');
                setShowDetailsModal(false);
                fetchRequests();
            } else {
                toast.error(data.message || 'Failed to reopen request');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to reopen request');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-100 text-yellow-800',
            contacted: 'bg-blue-100 text-blue-800',
            enrolled: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800'
        };
        return badges[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Counselor Requests</h1>
                    <p className="text-gray-600 mt-1">Manage test series enrollment requests</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1">
                        <div className="relative">
                            <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search by email, mobile, or test series..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="enrolled">Enrolled</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <PiSpinnerGap className="animate-spin text-[#00906D]" size={48} />
                    </div>
                ) : requests.length === 0 ? (
                    <div className="text-center py-12">
                        <PiPhoneCall className="mx-auto text-gray-400 mb-4" size={48} />
                        <p className="text-gray-600">No counselor requests found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test Series</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requested</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {requests.map((request) => (
                                    <tr key={request.requestId} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <PiUser className="text-gray-400" />
                                                <span className="font-medium text-gray-900">
                                                    {request.user?.name || 'Unknown'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1 text-sm">
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <PiEnvelope size={14} />
                                                    {request.user?.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <PiPhoneCall size={14} />
                                                    {request.mobileNumber}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm">
                                                <div className="font-medium text-gray-900">{request.testSeries?.title}</div>
                                                <div className="flex items-center gap-1 text-gray-600 mt-1">
                                                    <PiCurrencyInr size={14} />
                                                    {request.testSeries?.price}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(request.status)}`}>
                                                {request.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1 text-sm text-gray-600">
                                                <PiCalendar size={14} />
                                                {new Date(request.requestedAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => openDetailsModal(request)}
                                                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!isLoading && requests.length > 0 && totalPages > 1 && (
                    <div className="px-6 py-4 border-t flex items-center justify-between">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            Previous
                        </button>
                        <span className="text-sm text-gray-600">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>

            {/* Details Modal */}
            {showDetailsModal && selectedRequest && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full my-8">
                        {/* Header */}
                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-2xl font-bold text-gray-900">Request Details</h2>
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <PiXCircle size={24} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            {/* Status Badge */}
                            <div className="flex items-center gap-3">
                                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusBadge(selectedRequest.status)}`}>
                                    {selectedRequest.status.toUpperCase()}
                                </span>
                                <span className="text-sm text-gray-500">
                                    Request ID: {selectedRequest.requestId}
                                </span>
                            </div>

                            {/* User Information */}
                            <div className="bg-gray-50 rounded-lg p-4">
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <PiUser size={20} />
                                    User Information
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Name</p>
                                        <p className="font-medium text-gray-900">{selectedRequest.user?.name || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-medium text-gray-900">{selectedRequest.user?.email || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Mobile Number</p>
                                        <p className="font-medium text-gray-900">{selectedRequest.mobileNumber}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Test Series Information */}
                            <div className="bg-blue-50 rounded-lg p-4">
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <PiFileText size={20} />
                                    Test Series Details
                                </h3>
                                <div className="space-y-2">
                                    <div>
                                        <p className="text-sm text-gray-500">Title</p>
                                        <p className="font-medium text-gray-900">{selectedRequest.testSeries?.title}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Price</p>
                                        <p className="font-medium text-green-600 text-lg">₹{selectedRequest.testSeries?.price}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="bg-purple-50 rounded-lg p-4">
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <PiCalendar size={20} />
                                    Timeline
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Requested</span>
                                        <span className="font-medium text-gray-900">
                                            {new Date(selectedRequest.requestedAt).toLocaleString()}
                                        </span>
                                    </div>
                                    {selectedRequest.contactedAt && (
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-600">Contacted</span>
                                            <span className="font-medium text-gray-900">
                                                {new Date(selectedRequest.contactedAt).toLocaleString()}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Notes */}
                            {selectedRequest.counselorNotes && (
                                <div className="bg-yellow-50 rounded-lg p-4">
                                    <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
                                    <p className="text-gray-700">{selectedRequest.counselorNotes}</p>
                                </div>
                            )}

                            {/* Contacted By */}
                            {selectedRequest.contactedBy && (
                                <div className="text-sm text-gray-600">
                                    <p>Contacted by: <span className="font-medium text-gray-900">{selectedRequest.contactedBy.name}</span></p>
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="p-6 border-t bg-gray-50 flex gap-3 flex-wrap">
                            {selectedRequest.status === 'pending' && (
                                <>
                                    <button
                                        onClick={() => {
                                            setShowDetailsModal(false);
                                            setShowApproveModal(true);
                                        }}
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                                    >
                                        <PiCheckCircle size={20} />
                                        Approve & Enroll
                                    </button>
                                    <button
                                        onClick={() => {
                                            handleMarkAsContacted(selectedRequest.requestId);
                                            setShowDetailsModal(false);
                                        }}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                                    >
                                        <PiClock size={20} />
                                        Mark as Contacted
                                    </button>
                                    <button
                                        onClick={() => {
                                            handleReject(selectedRequest.requestId);
                                            setShowDetailsModal(false);
                                        }}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                                    >
                                        <PiXCircle size={20} />
                                        Reject
                                    </button>
                                </>
                            )}

                            {selectedRequest.status === 'contacted' && (
                                <>
                                    <button
                                        onClick={() => {
                                            setShowDetailsModal(false);
                                            setShowApproveModal(true);
                                        }}
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                                    >
                                        <PiCheckCircle size={20} />
                                        Approve & Enroll
                                    </button>
                                    <button
                                        onClick={() => {
                                            handleReject(selectedRequest.requestId);
                                            setShowDetailsModal(false);
                                        }}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                                    >
                                        <PiXCircle size={20} />
                                        Reject
                                    </button>
                                </>
                            )}

                            {selectedRequest.status === 'enrolled' && (
                                <>
                                    <button
                                        onClick={() => handleRevokeEnrollment(selectedRequest.requestId)}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                                    >
                                        <PiXCircle size={20} />
                                        Revoke Enrollment
                                    </button>
                                </>
                            )}

                            {selectedRequest.status === 'rejected' && (
                                <>
                                    <button
                                        onClick={() => {
                                            handleReopenRequest(selectedRequest.requestId);
                                        }}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                                    >
                                        <PiArrowCounterClockwise size={20} />
                                        Reopen Request
                                    </button>
                                    <div className="text-sm text-gray-600">
                                        Reopen this request to contact the user again and potentially approve them.
                                    </div>
                                </>
                            )}

                            <button
                                onClick={() => setShowDetailsModal(false)}
                                className="ml-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Approve Modal */}
            {showApproveModal && selectedRequest && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold mb-4">Approve & Enroll User</h3>

                        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 mb-1">User: <span className="font-medium text-gray-900">{selectedRequest.user?.name}</span></p>
                            <p className="text-sm text-gray-600 mb-1">Test Series: <span className="font-medium text-gray-900">{selectedRequest.testSeries?.title}</span></p>
                            <p className="text-sm text-gray-600">Price: <span className="font-medium text-green-600">₹{selectedRequest.testSeries?.price}</span></p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Notes (Optional)
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Add any notes about this enrollment..."
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowApproveModal(false);
                                    setSelectedRequest(null);
                                    setNotes('');
                                }}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                disabled={isProcessing}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleApprove}
                                disabled={isProcessing}
                                className="flex-1 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <PiSpinnerGap className="animate-spin" size={20} />
                                        Processing...
                                    </>
                                ) : (
                                    'Approve & Enroll'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CounselorRequestsPage;
