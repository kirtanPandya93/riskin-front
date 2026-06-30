// app/(protected)/profile/learning/order-history/page.js
"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaShoppingCart, FaReceipt, FaDownload, FaEye, 
  FaCheckCircle, FaClock, FaExclamationCircle,
  FaFilter, FaCalendar, FaCreditCard, FaTag,
  FaTimes, FaSpinner, FaChevronUp, FaChevronDown
} from 'react-icons/fa';
import { MdPayment } from 'react-icons/md';
import { useGetOrderHistoryQuery } from '@/app/lib/redux/features/profile/profileApiSlice';

const OrderHistoryPage = () => {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [page, setPage] = useState(1);

  const { data: ordersResponse, isLoading } = useGetOrderHistoryQuery({
    page,
    limit: 10,
    status: selectedFilter === 'all' ? undefined : selectedFilter,
    year: selectedYear === 'all' ? undefined : selectedYear
  });

  const orders = ordersResponse?.data?.orders || [];
  const pagination = ordersResponse?.data?.pagination || {};
  const summary = ordersResponse?.data?.summary || {};

  // Extract unique years from orders
  const years = ['all'];
  if (orders.length > 0) {
    const uniqueYears = [...new Set(orders.map(order => 
      new Date(order.orderDate).getFullYear().toString()
    ))].sort((a, b) => b - a);
    years.push(...uniqueYears);
  }

  const filterOptions = [
    { value: 'all', label: 'All Orders', count: pagination.total || 0 },
    { value: 'completed', label: 'Completed', count: orders.filter(o => o.status === 'completed').length },
    { value: 'pending', label: 'Pending', count: orders.filter(o => o.status === 'pending').length },
    { value: 'refunded', label: 'Refunded', count: orders.filter(o => o.status === 'refunded').length }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <FaCheckCircle className="text-green-600" />;
      case 'pending':
        return <FaClock className="text-yellow-600" />;
      case 'refunded':
        return <FaExclamationCircle className="text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'refunded': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDownloadInvoice = async (invoiceId) => {
    try {
      // This would typically trigger a download
      window.open(`/api/v1/invoices/${invoiceId}`, '_blank');
    } catch (error) {
      console.error('Failed to download invoice:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <FaSpinner className="animate-spin text-green-600" size={32} />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Order History</h1>
        <p className="text-gray-600 mt-2">View and manage your purchase history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FaShoppingCart className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{summary.totalOrders || 0}</p>
              <p className="text-sm text-gray-600">Total Orders</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <MdPayment className="text-green-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">₹{summary.totalSpent?.toFixed(2) || '0.00'}</p>
              <p className="text-sm text-gray-600">Total Spent</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <FaTag className="text-yellow-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">₹{summary.totalSaved?.toFixed(2) || '0.00'}</p>
              <p className="text-sm text-gray-600">Total Saved</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FaCreditCard className="text-purple-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {summary.completedOrders || 0}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Year Filter */}
          <select
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setPage(1); // Reset to first page
            }}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            {years.map(year => (
              <option key={year} value={year}>
                {year === 'all' ? 'All Years' : year}
              </option>
            ))}
          </select>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-4">
          {filterOptions.map(filter => (
            <button
              key={filter.value}
              onClick={() => {
                setSelectedFilter(filter.value);
                setPage(1); // Reset to first page
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedFilter === filter.value
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
              <span className="ml-2 text-sm">({filter.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
            {/* Order Header */}
            <div 
              className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-start gap-3">
                  {getStatusIcon(order.status)}
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Order #{order.id}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {formatDate(order.orderDate)}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <span className="text-sm text-gray-600">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">
                      ₹{order.total.toFixed(2)}
                    </p>
                    {order.discount > 0 && (
                      <p className="text-sm text-green-600">
                        Saved ₹{order.discount.toFixed(2)}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {order.invoice && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadInvoice(order.invoice.id);
                        }}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        title="Download Invoice"
                      >
                        <FaDownload className="text-gray-600" />
                      </button>
                    )}
                    <button
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      title={expandedOrder === order.id ? 'Hide Details' : 'View Details'}
                    >
                      {expandedOrder === order.id ? (
                        <FaChevronUp className="text-gray-600" />
                      ) : (
                        <FaChevronDown className="text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Expanded Details */}
            {expandedOrder === order.id && (
              <div className="border-t">
                {/* Order Items */}
                <div className="p-6 bg-gray-50">
                  <h4 className="font-semibold text-gray-800 mb-4">Order Items</h4>
                  <div className="space-y-3">
                    {order.items.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg">
                        <div>
                          <p className="font-medium text-gray-800">{item.title}</p>
                          {item.instructor && (
                            <p className="text-sm text-gray-600">by {item.instructor}</p>
                          )}
                          <p className="text-sm text-gray-500 capitalize">{item.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-800">
                            ₹{item.discountedPrice.toFixed(2)}
                          </p>
                          {item.price !== item.discountedPrice && (
                            <p className="text-sm text-gray-500 line-through">
                              ₹{item.price.toFixed(2)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Payment & Order Summary */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                  {/* Payment Details */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Payment Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method:</span>
                        <span className="font-medium">{order.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Details:</span>
                        <span className="font-medium">{order.paymentDetails}</span>
                      </div>
                      {order.refund && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Refund Amount:</span>
                            <span className="font-medium text-red-600">
                              ₹{order.refund.amount.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Refund Date:</span>
                            <span className="font-medium">
                              {new Date(order.refund.date).toLocaleDateString()}
                            </span>
                          </div>
                          {order.refund.reason && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Reason:</span>
                              <span className="font-medium">{order.refund.reason}</span>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  
                  {/* Order Summary */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Order Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium">₹{order.subtotal.toFixed(2)}</span>
                      </div>
                      {order.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount:</span>
                          <span className="font-medium">-₹{order.discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax:</span>
                        <span className="font-medium">₹{order.tax.toFixed(2)}</span>
                      </div>
                      <div className="pt-2 border-t flex justify-between">
                        <span className="font-semibold text-gray-800">Total:</span>
                        <span className="font-bold text-gray-800">₹{order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="p-6 bg-gray-50 border-t flex gap-3">
                  {order.invoice && (
                    <button 
                      onClick={() => handleDownloadInvoice(order.invoice.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaReceipt className="inline mr-2" />
                      Download Invoice
                    </button>
                  )}
                  {order.status === 'completed' && order.items.some(item => item.type === 'course') && (
                    <button 
                      onClick={() => router.push('/profile/learning/enrolled-courses')}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-white transition-colors"
                    >
                      View Courses
                    </button>
                  )}
                  {order.status === 'completed' && (
                    <button 
                      onClick={() => router.push('/support')}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-white transition-colors"
                    >
                      Need Help?
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <div className="flex items-center gap-2">
            {[...Array(Math.min(5, pagination.pages))].map((_, i) => {
              let pageNum;
              if (pagination.pages <= 5) {
                pageNum = i + 1;
              } else if (page <= 3) {
                pageNum = i + 1;
              } else if (page >= pagination.pages - 2) {
                pageNum = pagination.pages - 4 + i;
              } else {
                pageNum = page - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-10 h-10 rounded-lg ${
                    page === pageNum
                      ? 'bg-green-600 text-white'
                      : 'border hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === pagination.pages}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
      
      {/* Empty State */}
      {orders.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border">
          <FaShoppingCart className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No orders found</h3>
          <p className="text-gray-600">
            {selectedFilter !== 'all' || selectedYear !== 'all'
              ? 'Try adjusting your filters'
              : 'Start shopping to see your orders here'
            }
          </p>
          <button
            onClick={() => router.push('/courses')}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Browse Courses
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;