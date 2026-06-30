// app/(protected)/profile/learning/wishlist/page.js
"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaHeart, FaShoppingCart, FaTrash, FaClock, FaStar,
  FaFilter, FaSort, FaTag, FaSearch
} from 'react-icons/fa';
import { MdVideoLibrary } from 'react-icons/md';
import { 
  useGetWishlistQuery, 
  useRemoveFromWishlistMutation,
  useAddToWishlistMutation 
} from '@/app/lib/redux/features/profile/profileApiSlice';

const WishlistPage = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const { data: wishlistResponse, isLoading } = useGetWishlistQuery({
    page,
    limit: 9,
    category: selectedCategory === 'all' ? undefined : selectedCategory,
    sortBy
  });

  const [removeFromWishlist] = useRemoveFromWishlistMutation();

  const wishlistItems = wishlistResponse?.data?.items || [];
  const pagination = wishlistResponse?.data?.pagination || {};
  const summary = wishlistResponse?.data?.summary || {};

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Risk Management', label: 'Risk Management' },
    { value: 'Technology', label: 'Technology' },
    { value: 'Compliance', label: 'Compliance' },
    { value: 'Finance', label: 'Finance' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Added' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'discount', label: 'Highest Discount' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  const filteredItems = wishlistItems.filter(item => {
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleRemoveFromWishlist = async (courseId) => {
    try {
      await removeFromWishlist(courseId).unwrap();
      // Success notification could be added here
    } catch (error) {
      console.error('Failed to remove from wishlist:', error);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded-lg"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">My Wishlist</h1>
        <p className="text-gray-600 mt-2">Courses you&apos;re interested in</p>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-purple-200 text-sm">Total Items</p>
            <p className="text-3xl font-bold">{summary.totalItems || 0}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Total Value</p>
            <p className="text-3xl font-bold">₹{summary.totalValue?.toFixed(2) || '0.00'}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Total Savings</p>
            <p className="text-3xl font-bold">₹{summary.totalSavings?.toFixed(2) || '0.00'}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">On Sale</p>
            <p className="text-3xl font-bold">{summary.itemsOnSale || 0}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wishlist..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>
          
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Wishlist Items */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
              {/* Thumbnail */}
              <div className="relative h-48 bg-gray-200">
                <img 
                  src={item.thumbnail} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                {item.onSale && (
                  <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {item.discount}% OFF
                  </div>
                )}
                <button
                  onClick={() => handleRemoveFromWishlist(item.courseId)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  title="Remove from wishlist"
                >
                  <FaHeart className="text-red-500" size={20} />
                </button>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-800 line-clamp-2 flex-1">
                    {item.title}
                  </h3>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">
                  by {item.instructor}
                </p>
                
                {/* Course Info */}
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(item.level)}`}>
                    {item.level}
                  </span>
                  <div className="flex items-center gap-1">
                    <MdVideoLibrary />
                    <span>{item.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock />
                    <span>{item.duration}</span>
                  </div>
                </div>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <FaStar 
                        key={star} 
                        className={star <= Math.round(item.rating) ? 'text-yellow-500' : 'text-gray-300'} 
                        size={14} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {item.rating} ({item.reviewCount})
                  </span>
                </div>
                
                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-gray-800">
                    ₹{item.price}
                  </span>
                  {item.discount > 0 && (
                    <span className="text-sm text-gray-500 line-through">
                      ₹{item.originalPrice}
                    </span>
                  )}
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => router.push(`/courses/${item.courseId}`)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => {
                      // Add to cart logic
                      router.push('/cart');
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    <FaShoppingCart size={16} />
                    <span>Add to Cart</span>
                  </button>
                </div>
                
                {/* Added Date */}
                <p className="text-xs text-gray-500 mt-3">
                  Added {new Date(item.addedDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border">
          <FaHeart className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Your wishlist is empty
          </h3>
          <p className="text-gray-600 mb-6">
            Start adding courses you&apos;re interested in
          </p>
          <button
            onClick={() => router.push('/courses')}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Browse Courses
          </button>
        </div>
      )}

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
            {[...Array(pagination.pages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-lg ${
                  page === i + 1
                    ? 'bg-green-600 text-white'
                    : 'border hover:bg-gray-50'
                }`}
              >
                {i + 1}
              </button>
            ))}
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

      {/* Quick Actions */}
      {wishlistItems.length > 0 && (
        <div className="mt-8 bg-gray-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <FaShoppingCart />
              <span>Add All to Cart</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FaTag />
              <span>View Sale Items Only</span>
            </button>
            <button 
              className="flex items-center gap-2 px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <FaTrash />
              <span>Clear Wishlist</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;