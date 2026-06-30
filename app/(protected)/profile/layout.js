// app/(protected)/profile/layout.js
"use client"
import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  FaUser, FaBook, FaShoppingCart, FaFileAlt, FaHeart,
  FaChartBar, FaHome, FaBars, FaTimes, FaCog, FaGraduationCap,
  FaBriefcase, FaChevronRight, FaBell, FaShieldAlt, FaSignOutAlt,
  FaUsers, FaLock, FaChevronDown, FaChevronUp, FaClipboardList
} from 'react-icons/fa';
import { MdDashboard } from 'react-icons/md';
import { useGetProfileQuery } from '@/app/lib/redux/features/profile/profileApiSlice';
import { useLogoutMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import { clearLocalStorage } from '@/utils/localStorageUtils';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const ProfileLayout = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  
  const { data: profileData, isLoading } = useGetProfileQuery();
  const [logout] = useLogoutMutation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Open dropdown if user is on a settings page
  useEffect(() => {
    const settingsPaths = ['/profile/settings', '/profile/settings/notifications', '/profile/settings/privacy', '/profile/settings/security'];
    if (settingsPaths.some(path => pathname.startsWith(path))) {
      setSettingsDropdownOpen(true);
    }
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      clearLocalStorage();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navGroups = [
    {
      title: 'Profile',
      items: [
        { 
          id: 'dashboard', 
          label: 'Dashboard', 
          icon: MdDashboard, 
          path: '/profile/dashboard',
          roles: ['student', 'instructor'] 
        },
        { 
          id: 'personal', 
          label: 'Personal Info', 
          icon: FaUser, 
          path: '/profile/personal',
          roles: ['student', 'instructor'] 
        },
        { 
          id: 'professional', 
          label: 'Professional', 
          icon: FaBriefcase, 
          path: '/profile/professional',
          roles: ['student', 'instructor'] 
        },
      ]
    },
    {
      title: 'Learning',
      items: [
        {
          id: 'student-profile',
          label: 'Learning Profile',
          icon: FaGraduationCap,
          path: '/profile/student',
          roles: ['student']
        },
        {
          id: 'enrolled-courses',
          label: 'My Courses',
          icon: FaBook,
          path: '/profile/learning/enrolled-courses',
          roles: ['student']
        },
        {
          id: 'test-series',
          label: 'My Test Series',
          icon: FaClipboardList,
          path: '/profile/learning/test-series',
          roles: ['student']
        },
        {
          id: 'wishlist',
          label: 'Wishlist',
          icon: FaHeart,
          path: '/profile/learning/wishlist',
          roles: ['student']
        },
        {
          id: 'quiz-attempts',
          label: 'Quiz History',
          icon: FaFileAlt,
          path: '/profile/learning/quiz-attempts',
          roles: ['student']
        },
        {
          id: 'order-history',
          label: 'Order History',
          icon: FaShoppingCart,
          path: '/profile/learning/order-history',
          roles: ['student']
        },
      ]
    },
    {
      title: 'Account',
      items: [
        { 
          id: 'settings', 
          label: 'Settings', 
          icon: FaCog, 
          path: '/profile/settings',
          roles: ['student', 'instructor'],
          isDropdown: true,
          subItems: [
            { 
              id: 'security', 
              label: 'Security', 
              icon: FaLock, 
              path: '/profile/settings/security',
              roles: ['student', 'instructor'] 
            },
            { 
              id: 'notifications', 
              label: 'Notifications', 
              icon: FaBell, 
              path: '/profile/settings/notifications',
              roles: ['student', 'instructor'] 
            },
            { 
              id: 'privacy', 
              label: 'Privacy', 
              icon: FaShieldAlt, 
              path: '/profile/settings/privacy',
              roles: ['student', 'instructor'] 
            },
          ]
        },
      ]
    }
  ];

  const userRole = profileData?.data?.basic?.role || 'student';
  
  // Get current page title
  const getCurrentPageTitle = () => {
    const allItems = navGroups.flatMap(group => 
      group.items.flatMap(item => [item, ...(item.subItems || [])])
    );
    const currentItem = allItems.find(item => pathname.startsWith(item.path));
    return currentItem?.label || 'Profile';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const NavItem = ({ item, isSubItem = false }) => {
    const Icon = item.icon;
    const isActive = pathname.startsWith(item.path);
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isDropdownOpen = hasSubItems && settingsDropdownOpen;
    
    const handleClick = () => {
      if (hasSubItems) {
        setSettingsDropdownOpen(!settingsDropdownOpen);
      } else {
        router.push(item.path);
        if (isMobile) {
          setMobileMenuOpen(false);
        }
      }
    };

    return (
      <>
        <button
          onClick={handleClick}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
            isActive
              ? 'bg-green-50 text-green-600 font-medium shadow-sm'
              : 'hover:bg-gray-50 text-gray-700'
          } ${isSubItem ? 'pl-10' : ''}`}
        >
          <Icon size={20} />
          <span className="flex-1 text-left">{item.label}</span>
          {hasSubItems && (
            isDropdownOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />
          )}
          {isActive && !hasSubItems && (
            <FaChevronRight className="ml-auto" size={14} />
          )}
        </button>
        
        {/* Render sub-items if dropdown is open */}
        {hasSubItems && isDropdownOpen && (
          <div className="mt-1 space-y-1">
            {item.subItems
              .filter(subItem => subItem.roles.includes(userRole))
              .map(subItem => (
                <NavItem key={subItem.id} item={subItem} isSubItem={true} />
              ))}
          </div>
        )}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      {isMobile && (
        <div className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-xl font-semibold text-gray-800">
              {getCurrentPageTitle()}
            </h1>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" 
          onClick={() => setMobileMenuOpen(false)} 
        />
      )}

      {/* Mobile Slide Menu */}
      <div className={`lg:hidden fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full overflow-y-auto">
          {/* Profile Header in Menu */}
          <div className="p-4 bg-green-600 text-white">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                {profileData?.data?.basic?.avatarUrl ? (
                  <img 
                    src={getImageWithCacheBuster(profileData.data.basic.avatarUrl)} 
                    alt="Avatar" 
                    className="w-full h-full rounded-full object-cover" 
                  />
                ) : (
                  <FaUser size={24} />
                )}
              </div>
              <div>
                <h3 className="font-semibold">{profileData?.data?.basic?.name}</h3>
                <p className="text-sm opacity-90">{profileData?.data?.basic?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation Groups */}
          <nav className="p-4">
            {navGroups.map(group => {
              const groupItems = group.items.filter(item => 
                item.roles.includes(userRole)
              );
              
              if (groupItems.length === 0) return null;
              
              return (
                <div key={group.title} className="mb-6">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    {group.title}
                  </h3>
                  <div className="space-y-1">
                    {groupItems.map(item => (
                      <NavItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
            
            {/* Logout Button */}
            <button 
              onClick={handleLogout}
              className="w-full mt-6 flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <FaSignOutAlt size={20} />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="flex pt-[50px] h-[100vh]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white shadow-lg h-full overflow-y-auto">
          <div className="p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                {profileData?.data?.basic?.avatarUrl ? (
                  <img 
                    src={getImageWithCacheBuster(profileData.data.basic.avatarUrl)} 
                    alt="Avatar" 
                    className="w-full h-full rounded-full object-cover" 
                  />
                ) : (
                  <FaUser className="text-green-600" size={20} />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{profileData?.data?.basic?.name}</h3>
                <p className="text-sm text-gray-500 capitalize">{userRole}</p>
              </div>
            </div>
          </div>
          
          <nav className="p-4">
            {navGroups.map(group => {
              const groupItems = group.items.filter(item => 
                item.roles.includes(userRole)
              );
              
              if (groupItems.length === 0) return null;
              
              return (
                <div key={group.title} className="mb-6">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
                    {group.title}
                  </h3>
                  <div className="space-y-1">
                    {groupItems.map(item => (
                      <NavItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
            
            {/* Logout Button */}
            <div className="mt-8 pt-4 border-t">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FaSignOutAlt size={20} />
                <span>Logout</span>
              </button>
            </div>
          </nav>
        </aside>
        
        {/* Main Content */}
        <main className={`flex-1 overflow-y-auto ${isMobile ? 'pt-16' : ''}`}>
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (Optional - for quick access) */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t z-30">
          <div className="grid grid-cols-5 gap-1 p-2">
            {[
              { icon: MdDashboard, path: '/profile/dashboard', label: 'Home' },
              { icon: FaBook, path: '/profile/learning/enrolled-courses', label: 'Courses' },
              { icon: FaClipboardList, path: '/profile/learning/test-series', label: 'Tests' },
              { icon: FaCog, path: '/profile/settings', label: 'Settings' },
              { icon: FaUser, path: '/profile/personal', label: 'Profile' },
            ].map((item, index) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.path);
              
              // Hide learning-specific items for instructors
              if (userRole === 'instructor' && ['/profile/learning', '/profile/student'].some(p => item.path.includes(p))) {
                return null;
              }
              
              return (
                <button
                  key={index}
                  onClick={() => {
                    if (item.path === '/profile/settings') {
                      setSettingsDropdownOpen(!settingsDropdownOpen);
                    } else {
                      router.push(item.path);
                    }
                  }}
                  className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg transition-colors ${
                    isActive
                      ? 'text-green-600 bg-green-50'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            }).filter(Boolean)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileLayout;