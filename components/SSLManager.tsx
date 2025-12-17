import React, { useState } from 'react';
import { Shield, ShieldCheck, ShieldAlert, RefreshCw, Lock, Globe, CheckCircle, AlertTriangle, Play, Calendar } from 'lucide-react';

interface SSLDomain {
  id: string;
  domain: string;
  status: 'secured' | 'unsecured' | 'expired' | 'processing';
  issuer: string;
  expiry: string;
  autoRenew: boolean;
}

const SSLManager: React.FC = () => {
  const [domains, setDomains] = useState<SSLDomain[]>([
    { id: '1', domain: 'nexus.local', status: 'secured', issuer: "Let's Encrypt R3", expiry: '2024-01-15', autoRenew: true },
    { id: '2', domain: 'shop.nexus.local', status: 'unsecured', issuer: '-', expiry: '-', autoRenew: false },
    { id: '3', domain: 'blog.nexus.local', status: 'expired', issuer: "Let's Encrypt R3", expiry: '2023-11-01', autoRenew: false },
  ]);

  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleIssueSSL = (id: string) => {
    setProcessingId(id);
    
    // Simulate API call to Let's Encrypt
    setTimeout(() => {
      setDomains(prev => prev.map(d => {
        if (d.id === id) {
          const nextDate = new Date();
          nextDate.setDate(nextDate.getDate() + 90); // 90 days validity
          return {
            ...d,
            status: 'secured',
            issuer: "Let's Encrypt R3",
            expiry: nextDate.toISOString().split('T')[0],
            autoRenew: true
          };
        }
        return d;
      }));
      setProcessingId(null);
    }, 2500);
  };

  const toggleAutoRenew = (id: string) => {
    setDomains(prev => prev.map(d => 
      d.id === id ? { ...d, autoRenew: !d.autoRenew } : d
    ));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'secured':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            Secured
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 animate-pulse">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Issuing...
          </span>
        );
      case 'expired':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500/20">
            <ShieldAlert className="w-3.5 h-3.5" />
            Expired
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-600">
            <Lock className="w-3.5 h-3.5 opacity-50" />
            Not Secured
          </span>
        );
    }
  };

  return (
    <div className="p-8 h-full flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
              <ShieldCheck className="w-7 h-7 text-emerald-500" />
              SSL/TLS Manager
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Manage SSL certificates and auto-renewal settings</p>
          </div>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-colors">
            <RefreshCw className="w-4 h-4" />
            Check All Status
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-start gap-4">
           <div className="p-3 bg-blue-100 dark:bg-blue-500/10 rounded-lg text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-6 h-6" />
           </div>
           <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Let's Encrypt Integration</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Free, automated, and open certificate authority. We handle the validation and installation automatically.</p>
           </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-start gap-4">
           <div className="p-3 bg-purple-100 dark:bg-purple-500/10 rounded-lg text-purple-600 dark:text-purple-400">
              <RefreshCw className="w-6 h-6" />
           </div>
           <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Auto-Renewal</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Certificates are automatically renewed 30 days before expiration to ensure zero downtime.</p>
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm flex-1 flex flex-col">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 dark:text-white">Domain Certificates</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-700 px-2 py-1 rounded border border-gray-200 dark:border-gray-600">
                {domains.length} Domains Found
            </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-4 font-medium">Domain</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Issuer</th>
                <th className="px-6 py-4 font-medium">Expiry Date</th>
                <th className="px-6 py-4 font-medium">Auto-Renew</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {domains.map((domain) => (
                <tr key={domain.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${domain.status === 'secured' ? 'bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                            <Globe className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">{domain.domain}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(domain.status)}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                    {domain.issuer}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {domain.expiry}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                        onClick={() => toggleAutoRenew(domain.id)}
                        disabled={domain.status !== 'secured'}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                            domain.autoRenew ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-600'
                        } ${domain.status !== 'secured' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                        <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            domain.autoRenew ? 'translate-x-5' : 'translate-x-1'
                        }`} />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {domain.status === 'secured' ? (
                       <div className="flex justify-end gap-2">
                          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-500 text-xs font-medium bg-blue-50 dark:bg-blue-500/10 px-3 py-1.5 rounded hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
                             Details
                          </button>
                          <button 
                             onClick={() => handleIssueSSL(domain.id)}
                             disabled={!!processingId}
                             className="text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-xs font-medium px-2 py-1.5 rounded hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors"
                             title="Force Renew"
                          >
                             <RefreshCw className={`w-4 h-4 ${processingId === domain.id ? 'animate-spin' : ''}`} />
                          </button>
                       </div>
                    ) : (
                       <button 
                         onClick={() => handleIssueSSL(domain.id)}
                         disabled={!!processingId}
                         className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
                       >
                         {processingId === domain.id ? (
                            <>
                                <RefreshCw className="w-3 h-3 animate-spin" />
                                Issuing...
                            </>
                         ) : (
                            <>
                                <ShieldCheck className="w-3 h-3" />
                                Issue Let's Encrypt
                            </>
                         )}
                       </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-6 flex gap-4 p-4 bg-yellow-50 dark:bg-yellow-500/5 border border-yellow-200 dark:border-yellow-500/10 rounded-xl">
         <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 shrink-0 mt-0.5" />
         <div>
            <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-500">DNS Configuration Required</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-400/80 mt-1">
               To issue a Let's Encrypt certificate, your domain's DNS (A Record) must point to this server's IP address (45.33.22.11). Validation will fail if DNS is not propagated.
            </p>
         </div>
      </div>
    </div>
  );
};

export default SSLManager;