import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';

// Types
interface Permission {
    _id: string;
    name: string;
    description: string;
}

interface Role {
    _id: string;
    name: string;
    permissions: Permission[];
}

export default function Roles() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [editingRole, setEditingRole] = useState<Role | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const { register, handleSubmit, reset } = useForm();
    const [showModal, setShowModal] = useState(false);

    const fetchData = async () => {
        try {
            const [rolesRes, permsRes] = await Promise.all([
                api.get('/roles'),
                api.get('/permissions')
            ]);
            setRoles(rolesRes.data);
            setPermissions(permsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this role?')) return;
        try {
            await api.delete(`/roles/${id}`);
            fetchData();
        } catch (error) {
            console.error('Error deleting role:', error);
            alert('Failed to delete role');
        }
    };

    const handleEdit = (role: Role) => {
        setEditingRole(role);
        setIsCreating(false);
        reset({
            name: role.name,
            permissionIds: role.permissions.map(p => p._id)
        });
        setShowModal(true);
    };

    const handleCreate = () => {
        setEditingRole(null);
        setIsCreating(true);
        reset({ name: '', permissionIds: [] });
        setShowModal(true);
    };

    const onSubmit = async (data: any) => {
        try {
            const permissionIds = Array.isArray(data.permissionIds) ? data.permissionIds : (data.permissionIds ? [data.permissionIds] : []);

            if (isCreating) {
                await api.post('/roles', { name: data.name, permissionIds });
            } else if (editingRole) {
                // Typically we just update permissions in this UI scope or both name and permissions
                await api.put(`/roles/${editingRole._id}/permissions`, { permissionIds });
            }
            closeModal();
            fetchData();
        } catch (error) {
            console.error('Error saving role:', error);
            alert('Failed to save role');
        }
    };

    const closeModal = () => {
        setIsCreating(false);
        setEditingRole(null);
        setShowModal(false);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold">Role Management</h1>
                <button
                    onClick={handleCreate}
                    className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                    Create New Role
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {roles.map((role) => (
                    <div key={role._id} className="rounded-lg border bg-white p-6 shadow-sm">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">{role.name}</h3>
                                <p className="mt-1 text-sm text-gray-500">{role.permissions.length} permissions</p>
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleEdit(role)}
                                    className="text-sm font-medium text-blue-600 hover:underline"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(role._id)}
                                    className="text-sm font-medium text-red-600 hover:underline"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {role.permissions.slice(0, 5).map(p => (
                                <span key={p._id} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">
                                    {p.name}
                                </span>
                            ))}
                            {role.permissions.length > 5 && (
                                <span className="rounded-full bg-gray-50 px-2 py-0.5 text-xs text-gray-500">
                                    +{role.permissions.length - 5}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg max-h-[90vh] overflow-y-auto">
                        <h2 className="mb-4 text-xl font-bold">{isCreating ? 'Create New Role' : `Edit Role: ${editingRole?.name}`}</h2>
                        <form onSubmit={handleSubmit(onSubmit)}>

                            {isCreating && (
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">Role Name</label>
                                    <input
                                        {...register('name', { required: true })}
                                        type="text"
                                        className="mt-1 w-full rounded border p-2 focus:border-blue-500 focus:outline-none"
                                        placeholder="e.g. Moderator"
                                    />
                                </div>
                            )}

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-60 overflow-y-auto border p-3 rounded bg-gray-50">
                                    {permissions.map((perm) => (
                                        <div key={perm._id} className="flex items-start">
                                            <input
                                                {...register('permissionIds')}
                                                type="checkbox"
                                                value={perm._id}
                                                className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            // Note: defaultChecked logic handled by useForm's defaultValues/reset generally, 
                                            // but for mapping unknown checkbox lists, direct control or useForm controlled input is better. 
                                            // Here sticking to native input with react-hook-form registration.
                                            />
                                            <div className="ml-2">
                                                <label className="block text-sm font-medium text-gray-900">
                                                    {perm.name}
                                                </label>
                                                <p className="text-xs text-gray-500">{perm.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded px-4 py-2 text-gray-700 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
