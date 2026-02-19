import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';

// Types
interface User {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    roles: { _id: string; name: string }[];
}

interface Role {
    _id: string;
    name: string;
}

export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [roles, setRoles] = useState<Role[]>([]);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const { register, handleSubmit, reset } = useForm();
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchRoles = async () => {
        try {
            const response = await api.get('/roles');
            setRoles(response.data);
        } catch (error) {
            console.error('Error fetching roles:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, []);

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await api.delete(`/users/${id}`);
            fetchUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user');
        }
    };

    const handleEdit = (user: User) => {
        setEditingUser(user);
        // Pre-select roles (map to IDs for checkbox/multiselect)
        const userRoleIds = user.roles.map(r => r._id);
        reset({ roleIds: userRoleIds });
    };

    const onUpdateRoles = async (data: any) => {
        if (!editingUser) return;
        try {
            // Data.roleIds might be an array or a single value depends on form input type
            // Ensure it is an array
            const roleIds = Array.isArray(data.roleIds) ? data.roleIds : [data.roleIds];

            await api.put(`/users/${editingUser._id}/roles`, { roleIds });
            setEditingUser(null);
            fetchUsers();
        } catch (error) {
            console.error('Error updating roles:', error);
            alert('Failed to update roles');
        }
    };

    return (
        <div>
            <h1 className="mb-6 text-3xl font-bold">User Management</h1>

            {loading ? (
                <div>Loading users...</div>
            ) : (
                <div className="overflow-x-auto rounded-lg border shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 uppercase">
                            <tr>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Roles</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {users.map((user) => (
                                <tr key={user._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium">{user.firstName} {user.lastName}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1">
                                            {user.roles.map((role) => (
                                                <span key={role._id} className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">
                                                    {role.name}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <button
                                            onClick={() => handleEdit(user)}
                                            className="text-blue-600 hover:text-blue-900 font-medium"
                                        >
                                            Edit Roles
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user._id)}
                                            className="text-red-600 hover:text-red-900 font-medium"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Edit Modal */}
            {editingUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                        <h2 className="mb-4 text-xl font-bold">Edit Roles for {editingUser.firstName}</h2>
                        <form onSubmit={handleSubmit(onUpdateRoles)}>
                            <div className="space-y-2 mb-6">
                                <label className="block text-sm font-medium text-gray-700">Assign Roles</label>
                                <div className="space-y-1 max-h-40 overflow-y-auto border p-2 rounded">
                                    {roles.map((role) => (
                                        <div key={role._id} className="flex items-center">
                                            <input
                                                {...register('roleIds')}
                                                type="checkbox"
                                                value={role._id}
                                                id={`role-${role._id}`}
                                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                defaultChecked={editingUser.roles.some(r => r._id === role._id)}
                                            />
                                            <label htmlFor={`role-${role._id}`} className="ml-2 block text-sm text-gray-900">
                                                {role.name}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={() => setEditingUser(null)}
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
