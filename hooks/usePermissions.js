// hooks/usePermissions.js
import { useSelector } from 'react-redux';
import { useCheckCurrentUserPermissionsQuery } from '@/app/lib/redux/features/admin/adminPermissionApiSlice';
import { getFromLocalStorage } from '@/utils/localStorageUtils';

export const usePermissions = () => {
    // Get permissions from Redux store (if stored there after login)
    const storedPermissions = useSelector(state => state.auth.permissions || []);
    const storedModules = useSelector(state => state.auth.accessibleModules || {});
    
    // Also fetch current permissions from API (for real-time updates)
    const { 
        data: apiPermData, 
        isLoading, 
        error 
    } = useCheckCurrentUserPermissionsQuery(undefined, {
        skip: !getFromLocalStorage('superAdminToken'), // Skip if not logged in
    });
    
    // Use API data if available, otherwise fall back to stored data
    const permissions = apiPermData?.permissions || storedPermissions;
    const accessibleModules = apiPermData?.modules || storedModules;
    
    // Helper function to check if user has a specific permission
    const hasPermission = (permission) => {
        return permissions.includes(permission) || permissions.includes('*');
    };
    
    // Helper function to check if user has access to a module/submodule
    const hasModuleAccess = (moduleName, submodule = null) => {
        if (!accessibleModules[moduleName]) return false;
        
        if (!submodule) {
            // Just checking module access
            return true;
        }
        
        // Check specific submodule
        const modulePerms = accessibleModules[moduleName]?.permissions || [];
        const submodulePermission = `manage_${submodule}`;
        return modulePerms.includes(submodulePermission);
    };
    
    // Map routes to required permissions
    const canAccessRoute = (pathname) => {
        const routePermissions = {
            // Dashboard
            '/superadmin': 'view_dashboard',
            '/superadmin/dashboard': 'view_dashboard',
            
            // Learning Management
            '/superadmin/courses': 'manage_courses',
            '/superadmin/test-series': 'manage_test_series',
            '/superadmin/tests': 'manage_tests',
            '/superadmin/enrollments': 'manage_enrollments',
            
            // User Management
            '/superadmin/users': 'manage_users',
            
            // Content Management
            '/superadmin/research': 'manage_research_papers',
            '/superadmin/guest-mentors': 'manage_guest_mentors',
            '/superadmin/jobs': 'manage_jobs',
            
            // Forms & Inquiries
            '/superadmin/forms': 'manage_contact_forms',
            '/superadmin/course-contact': 'manage_course_inquiries',
            
            // Analytics & Settings
            '/superadmin/analytics': 'view_analytics',
            '/superadmin/settings': 'manage_settings',
        };
        
        // Check exact match first
        if (routePermissions[pathname]) {
            return hasPermission(routePermissions[pathname]);
        }
        
        // Check if it's a sub-route (e.g., /superadmin/users/123)
        for (const [route, permission] of Object.entries(routePermissions)) {
            if (pathname.startsWith(route)) {
                return hasPermission(permission);
            }
        }
        
        // If no specific permission is required, allow access
        return true;
    };
    
    // Get list of accessible menu items based on permissions
    const getAccessibleMenuItems = (menuItems) => {
        return menuItems.filter(item => {
            if (item.permission) {
                return hasPermission(item.permission);
            }
            
            if (item.children) {
                // Check if any child is accessible
                const accessibleChildren = item.children.filter(child => 
                    !child.permission || hasPermission(child.permission)
                );
                return accessibleChildren.length > 0;
            }
            
            return true; // No permission required
        }).map(item => {
            if (item.children) {
                // Filter children based on permissions
                return {
                    ...item,
                    children: item.children.filter(child => 
                        !child.permission || hasPermission(child.permission)
                    )
                };
            }
            return item;
        });
    };
    
    return {
        permissions,
        accessibleModules,
        hasPermission,
        hasModuleAccess,
        canAccessRoute,
        getAccessibleMenuItems,
        isLoading,
        error,
    };
};