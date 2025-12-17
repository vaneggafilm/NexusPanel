import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { User, HostingPackage } from '../types';
import { Users, Package, Plus, Trash2, CheckCircle, Shield, Server, UserPlus } from 'lucide-react';

const UserManager: React.FC = () => {
  const { users, addUser, deleteUser, packages, addPackage, deletePackage } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'packages'>('users');

  // Form States
  const [newUser, setNewUser] = useState({ username: '', password: '', role: 'user', packageId: '' });
  const [newPkg, setNewPkg] = useState({ name: '', diskSpace: '', bandwidth: '', maxDomains: 1 });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.username) return;
    
    const user: User = {
        id: Date.now().toString(),
        username: newUser.username,
        role: newUser.role as 'user' | 'admin',
        packageId: newUser.packageId,
        status: 'active',
        created: new Date().toLocaleDateString()
    };
    
    addUser(user);
    setNewUser({ username: '', password: '', role: 'user', packageId: '' });
  };

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkg.name) return;

    const pkg: HostingPackage = {
        id: Date.now().toString(),
        name: newPkg.name,
        diskSpace: newPkg.diskSpace,
        bandwidth: newPkg.bandwidth,
        maxDomains: Number(newPkg.maxDomains)
    };

    addPackage(pkg);
    setNewPkg({ name: '', diskSpace: '', bandwidth: '', maxDomains: 1 });
  };

  return (
    <div className="p-8 h-full flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">User & Package Management</h2>
        <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-800">
          <button 
            onClick={() => setActiveTab('users')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'users' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
          >
            Users Accounts
          </button>
          <button 
            onClick={() => setActiveTab('packages')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'packages' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
          >
            Hosting Packages
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        
        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Create User Form */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-blue-500" />
                    Create New User
                </h3>
                <form onSubmit={handleCreateUser} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Username</label>
                    <input 
                      type="text" 
                      value={newUser.username}
                      onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Password</label>
                    <input 
                      type="password" 
                      value={newUser.password}
                      onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                      placeholder="Default: 'password'"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Role</label>
                        <select 
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Package</label>
                        <select 
                        value={newUser.packageId}
                        onChange={(e) => setNewUser({...newUser, packageId: e.target.value})}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500"
                        >
                            <option value="">None</option>
                            {packages.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" /> Create User
                  </button>
                </form>
              </div>
            </div>

            {/* User List */}
            <div className="lg:col-span-2 space-y-4">
              {users.map((user) => {
                  const userPkg = packages.find(p => p.id === user.packageId);
                  return (
                    <div key={user.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                                {user.role === 'admin' ? <Shield className="w-5 h-5 text-purple-500" /> : <Users className="w-5 h-5 text-blue-500" />}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                    {user.username}
                                    {user.role === 'admin' && <span className="text-[10px] bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 px-1.5 py-0.5 rounded border border-purple-200 dark:border-purple-800">ADMIN</span>}
                                </h4>
                                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    <span>Created: {user.created}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1">
                                        <Package className="w-3 h-3" />
                                        {userPkg ? userPkg.name : 'No Package'}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => deleteUser(user.id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Delete User"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                  );
              })}
            </div>
          </div>
        )}

        {/* PACKAGES TAB */}
        {activeTab === 'packages' && (
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Create Package Form */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-500" />
                    Create Package
                </h3>
                <form onSubmit={handleCreatePackage} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Package Name</label>
                    <input 
                      type="text" 
                      value={newPkg.name}
                      onChange={(e) => setNewPkg({...newPkg, name: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-green-500"
                      placeholder="e.g. Gold Plan"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Disk Space</label>
                        <input 
                        type="text" 
                        value={newPkg.diskSpace}
                        onChange={(e) => setNewPkg({...newPkg, diskSpace: e.target.value})}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-green-500"
                        placeholder="e.g. 10GB"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Bandwidth</label>
                        <input 
                        type="text" 
                        value={newPkg.bandwidth}
                        onChange={(e) => setNewPkg({...newPkg, bandwidth: e.target.value})}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-green-500"
                        placeholder="e.g. 100GB"
                        />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Max Domains</label>
                    <input 
                      type="number" 
                      value={newPkg.maxDomains}
                      onChange={(e) => setNewPkg({...newPkg, maxDomains: Number(e.target.value)})}
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-green-500"
                      min="1"
                    />
                  </div>
                  <button type="submit" className="w-full py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" /> Create Package
                  </button>
                </form>
              </div>
            </div>

            {/* Package List */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {packages.map((pkg) => (
                  <div key={pkg.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 relative group">
                      <div className="flex justify-between items-start mb-4">
                         <div className="p-2 bg-green-100 dark:bg-green-500/10 rounded-lg">
                             <Server className="w-5 h-5 text-green-600 dark:text-green-400" />
                         </div>
                         <button 
                            onClick={() => deletePackage(pkg.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                         >
                             <Trash2 className="w-4 h-4" />
                         </button>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{pkg.name}</h4>
                      <div className="space-y-2 text-sm">
                          <div className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                              <span className="text-gray-500">Disk Space</span>
                              <span className="font-mono text-gray-900 dark:text-white">{pkg.diskSpace}</span>
                          </div>
                          <div className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                              <span className="text-gray-500">Bandwidth</span>
                              <span className="font-mono text-gray-900 dark:text-white">{pkg.bandwidth}</span>
                          </div>
                          <div className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                              <span className="text-gray-500">Domains</span>
                              <span className="font-mono text-gray-900 dark:text-white">{pkg.maxDomains}</span>
                          </div>
                      </div>
                  </div>
              ))}
            </div>
           </div> 
        )}

      </div>
    </div>
  );
};

export default UserManager;