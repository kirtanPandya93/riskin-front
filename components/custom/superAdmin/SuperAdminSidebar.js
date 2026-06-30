// components/custom/superAdmin/SuperAdminSidebar.js
"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import RiskInnLogo from '@/public/risk-inn-logo.jpeg';
import {
    PiHouse, 
    PiBookOpen, 
    PiVideo, 
    PiDatabase, 
    PiFileText, 
    PiEnvelope, 
    PiChartBar, 
    PiGear,
    PiUsers,
    PiFiles,
    PiSignOut,
    PiCaretRight,
    PiCaretDown,
    PiNewspaperClipping,
    PiBriefcase,
    PiUserCircleGear,
    PiClipboardText,
    PiSpinnerGap,
    PiPhoneCall
} from 'react-icons/pi';
import { useDispatch } from 'react-redux';
import { useLogoutMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import { logoutUser } from '@/app/lib/redux/features/auth/authSlice';
import { usePermissions } from '@/hooks/usePermissions';

// Icon mapping for dynamic menu items
const iconMap = {
    'dashboard': PiHouse,
    'learning_management': PiBookOpen,
    'courses': PiVideo,
    'test_series': PiFiles,
    'tests': PiDatabase,
    'enrollments': PiUsers,
    'user_management': PiUsers,
    'content_management': PiFileText,
    'research_papers': PiNewspaperClipping,
    'guest_mentors': PiUserCircleGear,
    'jobs': PiBriefcase,
    'forms_inquiries': PiEnvelope,
    'contact_forms': PiClipboardText,
    'course_inquiries': PiClipboardText,
    'counselor_requests': PiPhoneCall,
    'analytics': PiChartBar,
    'settings': PiGear,
};

// Route mapping for permissions
const permissionRouteMap = {
    'view_dashboard': {
        name: 'Dashboard',
        href: '/superadmin/dashboard',
        icon: 'dashboard'
    },
    'manage_courses': {
        name: 'Courses',
        href: '/superadmin/courses',
        icon: 'courses',
        parent: 'learning_management'
    },
    'manage_test_series': {
        name: 'Test Series',
        href: '/superadmin/test-series',
        icon: 'test_series',
        parent: 'learning_management'
    },
    'manage_tests': {
        name: 'Tests',
        href: '/superadmin/tests',
        icon: 'tests',
        parent: 'learning_management'
    },
    'manage_enrollments': {
        name: 'Enrollments',
        href: '/superadmin/enrollments',
        icon: 'enrollments',
        parent: 'learning_management'
    },
    'manage_users': {
        name: 'User Management',
        href: '/superadmin/users',
        icon: 'user_management'
    },
    'manage_research_papers': {
        name: 'Research Papers',
        href: '/superadmin/research',
        icon: 'research_papers',
        parent: 'content_management'
    },
    'manage_guest_mentors': {
        name: 'Guest Mentors',
        href: '/superadmin/guest-mentors',
        icon: 'guest_mentors',
        parent: 'content_management'
    },
    'manage_jobs': {
        name: 'Jobs',
        href: '/superadmin/jobs',
        icon: 'jobs',
        parent: 'content_management'
    },
    'manage_contact_forms': {
        name: 'Contact Forms',
        href: '/superadmin/forms',
        icon: 'contact_forms',
        parent: 'forms_inquiries'
    },
    'manage_course_inquiries': {
        name: 'Course Inquiries',
        href: '/superadmin/course-contact',
        icon: 'course_inquiries',
        parent: 'forms_inquiries'
    },
    'manage_counselor_requests': {
        name: 'Counselor Requests',
        href: '/superadmin/counselor-requests',
        icon: 'counselor_requests',
        parent: 'forms_inquiries'
    },
    'view_analytics': {
        name: 'Analytics',
        href: '/superadmin/analytics',
        icon: 'analytics'
    },
    'manage_settings': {
        name: 'Settings',
        href: '/superadmin/settings',
        icon: 'settings'
    }
};

// Parent menu configuration
const parentMenuConfig = {
    'learning_management': {
        name: 'Learning Management',
        icon: 'learning_management'
    },
    'content_management': {
        name: 'Content Management',
        icon: 'content_management'
    },
    'forms_inquiries': {
        name: 'Forms & Inquiries',
        icon: 'forms_inquiries'
    }
};

const SuperAdminSidebar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const dispatch = useDispatch();
    const [logoutApiCall] = useLogoutMutation();
    const [openDropdown, setOpenDropdown] = useState(null);
    const { permissions, isLoading: permissionsLoading } = usePermissions();
    
    // Build dynamic menu structure based on permissions
    const menuItems = useMemo(() => {
        if (!permissions || permissions.length === 0) {
            return [];
        }

        const menuStructure = [];
        const parentGroups = {};

        // First pass: organize items by parent
        permissions.forEach(permission => {
            const routeConfig = permissionRouteMap[permission];
            if (!routeConfig) return;

            if (routeConfig.parent) {
                // Group under parent
                if (!parentGroups[routeConfig.parent]) {
                    parentGroups[routeConfig.parent] = {
                        name: parentMenuConfig[routeConfig.parent].name,
                        icon: iconMap[parentMenuConfig[routeConfig.parent].icon],
                        children: []
                    };
                }
                parentGroups[routeConfig.parent].children.push({
                    name: routeConfig.name,
                    href: routeConfig.href,
                    icon: iconMap[routeConfig.icon],
                    current: pathname.includes(routeConfig.href)
                });
            } else {
                // Standalone menu item
                menuStructure.push({
                    name: routeConfig.name,
                    href: routeConfig.href,
                    icon: iconMap[routeConfig.icon],
                    current: pathname === routeConfig.href || 
                            (routeConfig.href !== '/superadmin' && pathname.startsWith(routeConfig.href))
                });
            }
        });

        // Second pass: add parent groups to menu structure
        Object.values(parentGroups).forEach(group => {
            if (group.children.length > 0) {
                menuStructure.push(group);
            }
        });

        // Sort menu items for consistent ordering
        return menuStructure.sort((a, b) => {
            const order = [
                'Dashboard',
                'Learning Management',
                'User Management',
                'Content Management',
                'Forms & Inquiries',
                'Analytics',
                'Settings'
            ];
            return order.indexOf(a.name) - order.indexOf(b.name);
        });
    }, [permissions, pathname]);

    // Auto-open dropdown if current route is inside it
    useEffect(() => {
        const currentMenuItem = menuItems.find(item => {
            if (item.children) {
                return item.children.some(child => pathname.startsWith(child.href));
            }
            return false;
        });
        
        if (currentMenuItem) {
            setOpenDropdown(currentMenuItem.name);
        }
    }, [pathname, menuItems]);

    const handleLogout = async () => {
        try {
            await logoutApiCall().unwrap();
            dispatch(logoutUser());  
            router.push('/superadmin/login'); 
        } catch (err) {
            console.error("Failed to logout:", err);
            dispatch(logoutUser());
            router.push('/superadmin/login');
        }
    };

    const toggleDropdown = (itemName) => {
        setOpenDropdown(prev => (prev === itemName ? null : itemName));
    };
    
    if (pathname === "/superadmin/login") {
        return null;
    }

    return (
        <aside className="w-64 bg-gray-800 text-gray-100 min-h-screen flex flex-col shadow-lg">
            <div className="p-6 border-b border-gray-700">
                <Link href="/superadmin" legacyBehavior>
                    <a className="flex items-center gap-3">
                        <Image src={RiskInnLogo} alt="Risk Inn Logo" width={40} height={40} className="rounded-md" />
                        <h1 className="text-xl font-semibold text-white">Risk Inn Admin</h1>
                    </a>
                </Link>
            </div>
            
            <nav className="flex-grow p-4 space-y-2">
                {permissionsLoading ? (
                    <div className="flex justify-center items-center py-8">
                        <PiSpinnerGap className="w-6 h-6 text-gray-400 animate-spin" />
                    </div>
                ) : menuItems.length === 0 ? (
                    <div className="text-center py-8 px-4">
                        <p className="text-gray-400 text-sm">No permissions assigned</p>
                        <p className="text-gray-500 text-xs mt-2">Contact your administrator</p>
                    </div>
                ) : (
                    menuItems.map((item) => {
                        const isParentActive = item.children 
                            ? item.children.some(child => pathname.startsWith(child.href)) 
                            : pathname === item.href || (item.href !== '/superadmin' && pathname.startsWith(item.href));

                        const Icon = item.icon;
                        const isCurrentDropdownOpen = openDropdown === item.name;

                        if (item.children) {
                            return (
                                <div key={item.name}>
                                    <button
                                        onClick={() => toggleDropdown(item.name)}
                                        className={`flex items-center justify-between w-full px-4 py-2.5 rounded-lg transition-colors duration-200 ease-in-out cursor-pointer
                                                    ${isParentActive || isCurrentDropdownOpen
                                                        ? 'bg-[#00906D] text-white shadow-sm'
                                                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                                    }`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <Icon size={20} />
                                            <span>{item.name}</span>
                                        </span>
                                        {isCurrentDropdownOpen ? <PiCaretDown size={16} /> : <PiCaretRight size={16} />}
                                    </button>
                                    {isCurrentDropdownOpen && (
                                        <div className="ml-6 mt-1 space-y-1">
                                            {item.children.map((child) => {
                                                const isChildActive = pathname === child.href || 
                                                    (child.href !== '/superadmin' && pathname.startsWith(child.href));
                                                return (
                                                    <Link key={child.name} href={child.href} legacyBehavior>
                                                        <a
                                                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ease-in-out
                                                                        ${isChildActive
                                                                            ? 'bg-gray-600 text-white'
                                                                            : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                                                        }`}
                                                        >
                                                            {child.icon && <child.icon size={18} />}
                                                            <span>{child.name}</span>
                                                        </a>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        } else {
                            return (
                                <Link key={item.name} href={item.href} legacyBehavior>
                                    <a
                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors duration-200 ease-in-out
                                                    ${isParentActive
                                                ? 'bg-[#00906D] text-white shadow-sm'
                                                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                            }`}
                                    >
                                        <Icon size={20} />
                                        <span>{item.name}</span>
                                    </a>
                                </Link>
                            );
                        }
                    })
                )}
            </nav>
            
            <div className="p-4 mt-auto border-t border-gray-700">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors duration-200 ease-in-out"
                >
                    <PiSignOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default SuperAdminSidebar;