// components/custom/superAdmin/modals/PermissionManagementModal.js
"use client";

import React, { useState, useEffect } from 'react';
import { 
    PiX, PiShieldCheck, PiSpinnerGap, PiCheckCircle, 
    PiWarningCircle, PiCaretDown, PiCaretRight, PiLightning,
    PiMagnifyingGlass
} from 'react-icons/pi';
import { toast } from 'react-toastify';
import {
    useGetGroupedPermissionsQuery,
    useGetAllRolesQuery,
    useGetUserPermissionsQuery,
    useUpdateUserPermissionsMutation,
    useGrantUserAccessMutation,
} from '@/app/lib/redux/features/admin/adminPermissionApiSlice';

// Quick access templates
const PERMISSION_TEMPLATES = {
    research_intern: {
        name: "Research Intern",
        description: "Access to research papers only",
        module: "content_management",
        submodules: ["research_papers"]
    },
    content_editor: {
        name: "Content Editor",
        description: "Full content management access",
        module: "content_management",
        submodules: ["*"]
    },
    course_manager: {
        name: "Course Manager",
        description: "Manage courses and enrollments",
        module: "learning_management",
        submodules: ["courses", "enrollments"]
    },
    test_manager: {
        name: "Test Manager",
        description: "Manage tests and test series",
        module: "learning_management",
        submodules: ["tests", "test_series"]
    },
    form_reviewer: {
        name: "Form Reviewer",
        description: "View and manage form submissions",
        module: "forms_inquiries",
        submodules: ["*"]
    },
};

const PermissionManagementModal = ({ userId, userName, onClose, onSave }) => {
    const [activeTab, setActiveTab] = useState('permissions'); // 'permissions' or 'roles'
    const [selectedPermissions, setSelectedPermissions] = useState([]);
    const [selectedRoles, setSelectedRoles] = useState([]);
    const [expandedModules, setExpandedModules] = useState({});
    const [searchTerm, setSearchTerm] = useState('');

    // API Queries
    const { data: groupedPermissions, isLoading: loadingPermissions } = useGetGroupedPermissionsQuery();
    const { data: allRoles, isLoading: loadingRoles } = useGetAllRolesQuery();
    const { data: userPermData, isLoading: loadingUserPerms } = useGetUserPermissionsQuery(userId);
    
    // Mutations
    const [updatePermissions, { isLoading: isUpdating }] = useUpdateUserPermissionsMutation();
    const [grantAccess] = useGrantUserAccessMutation();

    // Initialize selected permissions and roles when user data loads
    useEffect(() => {
        if (userPermData) {
            setSelectedPermissions(userPermData.directPermissions?.map(p => p._id) || []);
            setSelectedRoles(userPermData.roles?.map(r => r._id) || []);
        }
    }, [userPermData]);

    // Toggle module expansion
    const toggleModule = (moduleName) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleName]: !prev[moduleName]
        }));
    };

    // Toggle permission selection
    const togglePermission = (permissionId) => {
        setSelectedPermissions(prev => 
            prev.includes(permissionId)
                ? prev.filter(id => id !== permissionId)
                : [...prev, permissionId]
        );
    };

    // Toggle role selection
    const toggleRole = (roleId) => {
        setSelectedRoles(prev => 
            prev.includes(roleId)
                ? prev.filter(id => id !== roleId)
                : [...prev, roleId]
        );
    };

    // Apply quick template
    const applyTemplate = async (templateKey) => {
        const template = PERMISSION_TEMPLATES[templateKey];
        try {
            const result = await grantAccess({
                userId,
                module: template.module,
                submodules: template.submodules
            }).unwrap();
            
            toast.success(`Applied "${template.name}" template successfully!`);
            if (onSave) onSave();
            onClose();
        } catch (error) {
            toast.error(error.data?.message || 'Failed to apply template');
        }
    };

    // Save changes
    const handleSave = async () => {
        try {
            const currentPerms = userPermData?.directPermissions?.map(p => p._id) || [];
            const currentRoles = userPermData?.roles?.map(r => r._id) || [];
            
            // Calculate what to add/remove
            const permissionsToAdd = selectedPermissions.filter(id => !currentPerms.includes(id));
            const permissionsToRemove = currentPerms.filter(id => !selectedPermissions.includes(id));
            const rolesToAdd = selectedRoles.filter(id => !currentRoles.includes(id));
            const rolesToRemove = currentRoles.filter(id => !selectedRoles.includes(id));
            
            await updatePermissions({
                userId,
                permissions: permissionsToAdd,
                roles: rolesToAdd,
                removePermissions: permissionsToRemove,
                removeRoles: rolesToRemove,
            }).unwrap();
            
            toast.success('Permissions updated successfully!');
            if (onSave) onSave();
            onClose();
        } catch (error) {
            toast.error(error.data?.message || 'Failed to update permissions');
        }
    };

    // Filter permissions based on search
    const filterPermissions = (permissions) => {
        if (!searchTerm) return permissions;
        return permissions.filter(perm => 
            perm.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            perm.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    const isLoading = loadingPermissions || loadingRoles || loadingUserPerms;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <PiShieldCheck size={24} className="text-[#00906D]" />
                            Manage Permissions
                        </h2>
                        <p className="text-sm text-gray-600 mt-1">
                            Managing access for: <span className="font-semibold">{userName}</span>
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <PiX size={20} />
                    </button>
                </div>

                {/* Quick Templates */}
                <div className="px-6 py-3 border-b border-gray-200 bg-gray-50">
                    <p className="text-xs font-semibold text-gray-600 mb-2 flex items-center gap-1">
                        <PiLightning size={14} /> QUICK TEMPLATES
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(PERMISSION_TEMPLATES).map(([key, template]) => (
                            <button
                                key={key}
                                onClick={() => applyTemplate(key)}
                                className="px-3 py-1.5 text-xs font-medium bg-white border border-gray-300 rounded-md hover:bg-[#00906D] hover:text-white hover:border-[#00906D] transition-colors"
                                title={template.description}
                            >
                                {template.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('permissions')}
                        className={`px-6 py-3 text-sm font-medium transition-colors ${
                            activeTab === 'permissions'
                                ? 'text-[#00906D] border-b-2 border-[#00906D]'
                                : 'text-gray-600 hover:text-gray-800'
                        }`}
                    >
                        Direct Permissions
                    </button>
                    <button
                        onClick={() => setActiveTab('roles')}
                        className={`px-6 py-3 text-sm font-medium transition-colors ${
                            activeTab === 'roles'
                                ? 'text-[#00906D] border-b-2 border-[#00906D]'
                                : 'text-gray-600 hover:text-gray-800'
                        }`}
                    >
                        Roles
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 280px)' }}>
                    {isLoading ? (
                        <div className="flex justify-center items-center py-12">
                            <PiSpinnerGap className="w-8 h-8 text-[#00906D] animate-spin" />
                        </div>
                    ) : (
                        <>
                            {activeTab === 'permissions' && groupedPermissions && (
                                <div className="space-y-4">
                                    {/* Search */}
                                    <div className="relative mb-4">
                                        <input
                                            type="text"
                                            placeholder="Search permissions..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D]"
                                        />
                                        <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    </div>

                                    {/* Permission Groups */}
                                    {Object.entries(groupedPermissions).map(([moduleName, moduleData]) => {
                                        const filteredPerms = filterPermissions(moduleData.permissions || []);
                                        if (filteredPerms.length === 0 && searchTerm) return null;
                                        
                                        return (
                                            <div key={moduleName} className="border border-gray-200 rounded-lg">
                                                <button
                                                    onClick={() => toggleModule(moduleName)}
                                                    className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
                                                >
                                                    <span className="font-medium text-gray-800">
                                                        {moduleData.displayName || moduleName}
                                                    </span>
                                                    {expandedModules[moduleName] ? 
                                                        <PiCaretDown size={16} /> : 
                                                        <PiCaretRight size={16} />
                                                    }
                                                </button>
                                                
                                                {expandedModules[moduleName] && (
                                                    <div className="p-4 space-y-2">
                                                        {filteredPerms.map((permission) => (
                                                            <label
                                                                key={permission._id}
                                                                className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                                                            >
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedPermissions.includes(permission._id)}
                                                                    onChange={() => togglePermission(permission._id)}
                                                                    className="w-4 h-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                                                />
                                                                <div className="flex-1">
                                                                    <p className="text-sm font-medium text-gray-700">
                                                                        {permission.displayName}
                                                                    </p>
                                                                    {permission.description && (
                                                                        <p className="text-xs text-gray-500">
                                                                            {permission.description}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </label>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {activeTab === 'roles' && allRoles && (
                                <div className="space-y-3">
                                    {allRoles.filter(role => !role.isSystem).map((role) => (
                                        <label
                                            key={role._id}
                                            className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedRoles.includes(role._id)}
                                                onChange={() => toggleRole(role._id)}
                                                className="w-4 h-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded mt-0.5"
                                            />
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-700">
                                                    {role.displayName}
                                                </p>
                                                {role.description && (
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {role.description}
                                                    </p>
                                                )}
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {role.permissions?.slice(0, 3).map(perm => (
                                                        <span key={perm._id} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                                            {perm.displayName}
                                                        </span>
                                                    ))}
                                                    {role.permissions?.length > 3 && (
                                                        <span className="text-xs text-gray-500">
                                                            +{role.permissions.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                        <PiWarningCircle size={16} />
                        <span>Changes will take effect immediately</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isUpdating}
                            className="px-4 py-2 text-sm font-medium bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isUpdating ? (
                                <>
                                    <PiSpinnerGap className="animate-spin h-4 w-4" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <PiCheckCircle size={16} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PermissionManagementModal;