import React, { useState, useEffect } from 'react';
import { Lock, LogOut, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { cn } from './utils/cn';

const API_URL = 'http://localhost:3001';

interface AuthStatus {
  authenticated: boolean;
  phoneNumber: string | null;
  firstName: string | null;
}

interface StarEntry {
  date: string;
  postId: string;
  userId: string;
  username: string;
  userName: string;
  stars: number;
  messageLink: string;
}

interface Stats {
  totalMessages: number;
  totalStars: number;
  topUsers: Array<{ userId: string; userName: string; username: string; stars: number; messages: number }>;
  topMessages: StarEntry[];
}

export default function App() {
  const [authStatus, setAuthStatus] = useState<AuthStatus>({ authenticated: false, phoneNumber: null, firstName: null });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [channelUsername, setChannelUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [step, setStep] = useState<'phone' | 'code' | 'authenticated'>('phone');
  const [stars, setStars] = useState<StarEntry[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [showStats, setShowStats] = useState(false);

  // Проверить статус авторизации при загрузке
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/status`, {
        credentials: 'include'
      });
      const data = await response.json();
      setAuthStatus(data);
      if (data.authenticated) {
        setStep('authenticated');
      }
    } catch (err) {
      console.error('Auth check failed:', err);
      setError('Failed to connect to server. Make sure it\'s running on port 3001');
    }
  };

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/request-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ phoneNumber })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to request code');
      }

      const data = await response.json();
      setSuccess(`Code sent! Test code: ${data.testCode}`);
      setStep('code');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error requesting code');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/verify-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to verify code');
      }

      const data = await response.json();
      setSuccess(`Welcome, ${data.firstName}!`);
      await checkAuthStatus();
      setStep('authenticated');
      setCode('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid code');
    } finally {
      setLoading(false);
    }
  };

  const handleParseChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/parse/channel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ channelUsername })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to parse channel');
      }

      const data = await response.json();
      setSuccess(`Found ${data.messageCount} messages with ${data.totalStars} stars!`);
      
      // Загрузить данные
      await loadStarsData();
      await loadStats();
      setChannelUsername('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error parsing channel');
    } finally {
      setLoading(false);
    }
  };

  const loadStarsData = async () => {
    try {
      const response = await fetch(`${API_URL}/api/parse/stars`, {
        credentials: 'include'
      });
      const data = await response.json();
      setStars(data.stars || []);
    } catch (err) {
      console.error('Failed to load stars:', err);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch(`${API_URL}/api/parse/stats`, {
        credentials: 'include'
      });
      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      setAuthStatus({ authenticated: false, phoneNumber: null, firstName: null });
      setStep('phone');
      setStars([]);
      setStats(null);
      setSuccess('Logged out successfully');
    } catch (err) {
      setError('Failed to logout');
    }
  };

  const handleExport = async () => {
    try {
      const response = await fetch(`${API_URL}/api/parse/export`, {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Export failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'telegram-stars.csv';
      a.click();
      window.URL.revokeObjectURL(url);
      setSuccess('Exported to CSV');
    } catch (err) {
      setError('Failed to export');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      </div>

      <div className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
                <span className="text-white font-bold">⭐</span>
              </div>
              <h1 className="text-xl font-bold text-white">Telegram Stars Parser</h1>
            </div>
            {authStatus.authenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            )}
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
          {/* Alerts */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300 flex items-start gap-3">
              <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
              <div>{error}</div>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300 flex items-start gap-3">
              <CheckCircle size={20} className="flex-shrink-0 mt-0.5" />
              <div>{success}</div>
            </div>
          )}

          {/* Authentication Section */}
          {!authStatus.authenticated ? (
            <div className="max-w-md mx-auto">
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
                    <Lock size={32} className="text-white" />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white text-center mb-2">Sign In</h2>
                <p className="text-gray-400 text-center mb-6">Using Telegram account</p>

                {step === 'phone' && (
                  <form onSubmit={handleRequestCode} className="space-y-4">
                    <input
                      type="tel"
                      placeholder="+1234567890"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition"
                      required
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className={cn(
                        'w-full py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2',
                        loading
                          ? 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700'
                      )}
                    >
                      {loading && <Loader size={18} className="animate-spin" />}
                      Send Code
                    </button>
                  </form>
                )}

                {step === 'code' && (
                  <form onSubmit={handleVerifyCode} className="space-y-4">
                    <p className="text-sm text-gray-400 mb-4">
                      Enter the code sent to {phoneNumber}
                    </p>
                    <input
                      type="text"
                      placeholder="12345"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      maxLength={6}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition text-center text-2xl tracking-widest"
                      required
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className={cn(
                        'w-full py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2',
                        loading
                          ? 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700'
                      )}
                    >
                      {loading && <Loader size={18} className="animate-spin" />}
                      Verify
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep('phone');
                        setCode('');
                      }}
                      className="w-full py-2 text-sm text-gray-400 hover:text-gray-300"
                    >
                      Back
                    </button>
                  </form>
                )}

                <p className="text-xs text-gray-500 text-center mt-6">
                  💡 Test: Use code <strong>12345</strong> with any phone number
                </p>
              </div>
            </div>
          ) : (
            /* Main Dashboard */
            <div className="space-y-6">
              {/* User Info */}
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6">
                <p className="text-gray-300">
                  Logged in as <strong className="text-white">{authStatus.firstName}</strong> ({authStatus.phoneNumber})
                </p>
              </div>

              {/* Parse Channel */}
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-6">Parse Channel</h2>
                <form onSubmit={handleParseChannel} className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Channel username (e.g., durov, telegram)"
                    value={channelUsername}
                    onChange={(e) => setChannelUsername(e.target.value.replace(/^@/, ''))}
                    className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className={cn(
                      'px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2',
                      loading
                        ? 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700'
                    )}
                  >
                    {loading && <Loader size={18} className="animate-spin" />}
                    {loading ? 'Parsing...' : 'Parse'}
                  </button>
                </form>
              </div>

              {/* Stats */}
              {stats && stats.totalMessages > 0 && (
                <>
                  {/* Stats Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6">
                      <p className="text-gray-400 text-sm mb-2">Total Messages</p>
                      <p className="text-3xl font-bold text-white">{stats.totalMessages}</p>
                    </div>
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6">
                      <p className="text-gray-400 text-sm mb-2">Total Stars</p>
                      <p className="text-3xl font-bold text-yellow-400">⭐ {stats.totalStars}</p>
                    </div>
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6">
                      <p className="text-gray-400 text-sm mb-2">Top User</p>
                      <p className="text-xl font-bold text-white">{stats.topUsers[0]?.userName || 'N/A'}</p>
                      <p className="text-sm text-gray-400">{stats.topUsers[0]?.stars || 0} stars</p>
                    </div>
                  </div>

                  {/* Export Button */}
                  <button
                    onClick={handleExport}
                    className="w-full px-6 py-3 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-300 font-semibold transition"
                  >
                    📥 Export to CSV
                  </button>

                  {/* Stats Toggle */}
                  <button
                    onClick={() => setShowStats(!showStats)}
                    className="w-full px-6 py-3 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-semibold transition"
                  >
                    {showStats ? '▼ Hide Details' : '▶ Show Details'}
                  </button>

                  {showStats && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Top Users */}
                      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Top Users</h3>
                        <div className="space-y-3">
                          {stats.topUsers.map((user, idx) => (
                            <div key={idx} className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                              <div>
                                <p className="font-semibold text-white">{user.userName}</p>
                                <p className="text-sm text-gray-400">@{user.username}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-yellow-400">⭐ {user.stars}</p>
                                <p className="text-sm text-gray-400">{user.messages} posts</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Top Messages */}
                      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Top Posts</h3>
                        <div className="space-y-3">
                          {stats.topMessages.slice(0, 5).map((msg, idx) => (
                            <a
                              key={idx}
                              href={msg.messageLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
                            >
                              <div className="flex justify-between items-center">
                                <p className="text-sm text-gray-300 truncate">Post #{msg.postId.split('_')[1]}</p>
                                <p className="font-bold text-yellow-400">⭐ {msg.stars}</p>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">{new Date(msg.date).toLocaleDateString()}</p>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* All Stars Table */}
                  {stars.length > 0 && (
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 overflow-x-auto">
                      <h3 className="text-xl font-bold text-white mb-4">All Stars ({stars.length})</h3>
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/20">
                            <th className="text-left py-2 px-3 text-gray-400">Post</th>
                            <th className="text-left py-2 px-3 text-gray-400">User</th>
                            <th className="text-left py-2 px-3 text-gray-400">Stars</th>
                            <th className="text-left py-2 px-3 text-gray-400">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {stars.map((star, idx) => (
                            <tr key={idx} className="border-b border-white/10 hover:bg-white/5 transition">
                              <td className="py-3 px-3 text-gray-300 truncate max-w-[150px]">
                                <a href={star.messageLink} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">
                                  #{star.postId.split('_')[1]}
                                </a>
                              </td>
                              <td className="py-3 px-3">
                                <p className="text-white font-semibold">{star.userName}</p>
                                <p className="text-xs text-gray-500">@{star.username}</p>
                              </td>
                              <td className="py-3 px-3 text-yellow-400 font-bold">⭐ {star.stars}</td>
                              <td className="py-3 px-3 text-gray-500 text-xs">{new Date(star.date).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}

              {stats && stats.totalMessages === 0 && (
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-12 text-center">
                  <p className="text-gray-400 text-lg">👆 Select a channel to parse stars</p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
