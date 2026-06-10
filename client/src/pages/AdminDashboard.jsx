import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ArrowUpDown, ArrowUp, ArrowDown,
  Shield, LogOut, RefreshCw, Users, Mail,
  Clock, CheckCircle, Eye, ChevronDown, AlertTriangle,
  X, Download,
} from 'lucide-react';

// ── Constants ─────────────────────────────────────────────────────────────────
const ADMIN_PASSWORD = 'shecan@2024';
const SESSION_KEY = 'scf_admin_auth';

const STATUS_STYLES = {
  'New Inquiry': 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 border border-violet-200 dark:border-violet-800',
  'Reviewed':    'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800',
  'Contacted':   'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800',
  'Resolved':    'bg-slate-100 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400 border border-slate-200 dark:border-slate-700',
};

const STATUS_OPTIONS = ['New Inquiry', 'Reviewed', 'Contacted', 'Resolved'];

// ── Password Gate ─────────────────────────────────────────────────────────────
function PasswordGate({ onAuth }) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (pw === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, '1');
        onAuth();
      } else {
        setError('Incorrect password. Please try again.');
        setPw('');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl p-8 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-violet-500/25">
          <Shield className="h-8 w-8 text-white" />
        </div>

        <h1 className="text-2xl font-extrabold text-white mb-1 font-display">Admin Access</h1>
        <p className="text-slate-400 text-sm mb-8">She Can Foundation — Contact Dashboard</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(''); }}
            placeholder="Enter admin password"
            autoFocus
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all font-medium text-center tracking-widest"
          />

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-sm text-rose-400 bg-rose-950/40 border border-rose-900/50 rounded-xl px-4 py-2"
              >
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={loading || !pw}
            className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-violet-500/20 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
          >
            {loading ? 'Verifying...' : 'Access Dashboard'}
          </button>
        </form>

        <p className="text-xs text-slate-600 mt-6">
          Default password: <code className="text-slate-500">shecan@2024</code>
        </p>
      </motion.div>
    </div>
  );
}

// ── Status Badge + Dropdown ───────────────────────────────────────────────────
function StatusDropdown({ submission, onUpdate }) {
  const [open, setOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  const handleChange = async (newStatus) => {
    setOpen(false);
    if (newStatus === submission.status) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/contact/${submission._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok) onUpdate(submission._id, newStatus);
    } catch {
      // fail silently — status reverts visually on next fetch
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen((o) => !o)}
        disabled={updating}
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${STATUS_STYLES[submission.status]}`}
      >
        {updating ? <RefreshCw className="h-3 w-3 animate-spin" /> : null}
        {submission.status}
        <ChevronDown className="h-3 w-3 opacity-70" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute left-0 top-full mt-1 z-20 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden min-w-[130px]"
            >
              {STATUS_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleChange(s)}
                  className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer ${
                    s === submission.status ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
function Dashboard({ onLogout }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sortDir, setSortDir] = useState('desc'); // 'desc' = newest first
  const [selectedMessage, setSelectedMessage] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to fetch');
      // Assign stable sequential IDs based on insertion order (oldest is SCF-0001)
      const mapped = data.data.map((item, index) => {
        const seqNumber = data.data.length - index;
        return {
          ...item,
          seqId: `SCF-${String(seqNumber).padStart(4, '0')}`
        };
      });
      setSubmissions(mapped);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusUpdate = (id, newStatus) => {
    setSubmissions((prev) =>
      prev.map((s) => (s._id === id ? { ...s, status: newStatus } : s))
    );
    // If the modal is currently open for this submission, update the modal data too
    setSelectedMessage((prev) => (prev && prev._id === id ? { ...prev, status: newStatus } : prev));
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return submissions
      .filter((s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q))
      .sort((a, b) => {
        const diff = new Date(b.createdAt) - new Date(a.createdAt);
        return sortDir === 'desc' ? diff : -diff;
      });
  }, [submissions, search, sortDir]);

  // Stats
  const today = new Date().toDateString();
  const todayCount = submissions.filter((s) => new Date(s.createdAt).toDateString() === today).length;
  const pendingCount = submissions.filter((s) => s.status === 'New Inquiry').length;
  const contactedCount = submissions.filter((s) => s.status === 'Contacted').length;

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
      + ', ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const exportToCSV = () => {
    if (filtered.length === 0) return;
    
    // Header
    const headers = ['ID', 'Name', 'Email', 'Message', 'Status', 'Date'];
    
    // Rows
    const rows = filtered.map((s) => [
      s.seqId,
      s.name.replace(/"/g, '""'),
      s.email.replace(/"/g, '""'),
      s.message.replace(/"/g, '""'),
      s.status,
      formatDate(s.createdAt)
    ]);
    
    // Combine CSV contents
    const csvContent = [
      headers.join(','),
      ...rows.map((r) => r.map((val) => `"${val}"`).join(','))
    ].join('\n');
    
    // Trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `she_can_foundation_inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center shadow-md">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold text-white text-lg leading-tight font-display">Admin Dashboard</h1>
              <p className="text-xs text-slate-400">She Can Foundation · Contact Submissions</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchData}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Refresh"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* ── Stats Bar ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Users,        label: 'Total Inquiries',   value: submissions.length, color: 'from-violet-500 to-purple-600' },
            { icon: Clock,        label: "Today's Inquiries", value: todayCount,         color: 'from-pink-500 to-rose-600' },
            { icon: CheckCircle,  label: 'Pending Review',    value: pendingCount,       color: 'from-emerald-500 to-teal-600' },
            { icon: Mail,         label: 'Contacted',         value: contactedCount,     color: 'from-amber-500 to-orange-500' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0 shadow-md`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white leading-none">{value}</p>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Controls ───────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm font-medium"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:border-violet-500 hover:text-violet-400 text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              {sortDir === 'desc' ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
              {sortDir === 'desc' ? 'Newest First' : 'Oldest First'}
            </button>
            <button
              onClick={exportToCSV}
              disabled={filtered.length === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-all shadow-md shadow-emerald-950/20 cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* ── Table ──────────────────────────────────────────────────── */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">

          {/* Loading */}
          {loading && (
            <div className="py-20 flex flex-col items-center gap-3 text-slate-500">
              <RefreshCw className="h-8 w-8 animate-spin text-violet-500" />
              <p className="text-sm font-semibold">Loading submissions…</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="py-20 flex flex-col items-center gap-3 text-rose-400">
              <AlertTriangle className="h-8 w-8" />
              <p className="text-sm font-semibold">{error}</p>
              <button onClick={fetchData} className="text-xs underline hover:text-rose-300 cursor-pointer">Try again</button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && filtered.length === 0 && (
            <div className="py-20 flex flex-col items-center text-center px-4 gap-3 text-slate-500">
              <Mail className="h-12 w-12 opacity-30 text-violet-450 mb-1" />
              {search ? (
                <>
                  <p className="font-semibold text-slate-300">No results match your search.</p>
                  <button onClick={() => setSearch('')} className="text-xs text-violet-400 hover:underline font-semibold cursor-pointer">Clear search query</button>
                </>
              ) : (
                <>
                  <p className="font-extrabold text-white text-base">No inquiries received yet.</p>
                  <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                    Connect With She Can Foundation submissions will appear here.
                  </p>
                </>
              )}
            </div>
          )}

          {/* Desktop table */}
          {!loading && !error && filtered.length > 0 && (
            <>
              {/* Desktop */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-800/50">
                      {['ID', 'Name', 'Email', 'Message', 'Status', 'Date'].map((h) => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filtered.map((s, i) => (
                      <tr key={s._id} className="hover:bg-slate-800/40 transition-colors group">
                        <td className="px-5 py-4 text-violet-400 font-mono text-xs font-bold whitespace-nowrap">{s.seqId}</td>
                        <td className="px-5 py-4 font-semibold text-slate-200 whitespace-nowrap">{s.name}</td>
                        <td className="px-5 py-4 text-slate-400 whitespace-nowrap">
                          <a href={`mailto:${s.email}`} className="hover:text-violet-400 transition-colors">{s.email}</a>
                        </td>
                        <td className="px-5 py-4 text-slate-450 max-w-[280px]">
                          <div className="flex items-center justify-between gap-3">
                            <span className="truncate block max-w-[180px] text-slate-400 font-medium">
                              {s.message}
                            </span>
                            <button
                              onClick={() => setSelectedMessage(s)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-violet-400 hover:text-violet-300 hover:bg-violet-950/40 transition-colors cursor-pointer bg-slate-850 px-2 py-1 rounded-lg border border-slate-700/60"
                            >
                              <Eye className="h-3 w-3" />
                              View
                            </button>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <StatusDropdown submission={s} onUpdate={handleStatusUpdate} />
                        </td>
                        <td className="px-5 py-4 text-slate-500 text-xs whitespace-nowrap font-mono">{formatDate(s.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-slate-800">
                {filtered.map((s, i) => (
                  <div key={s._id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] text-violet-400 font-mono bg-slate-850 px-1.5 py-0.5 rounded border border-slate-800 font-bold">
                            {s.seqId}
                          </span>
                          <p className="font-bold text-slate-200">{s.name}</p>
                        </div>
                        <a href={`mailto:${s.email}`} className="text-xs text-slate-400 hover:text-violet-400 transition-colors">{s.email}</a>
                      </div>
                      <StatusDropdown submission={s} onUpdate={handleStatusUpdate} />
                    </div>
                    <div className="flex items-end justify-between gap-4 bg-slate-950/30 p-2.5 rounded-xl border border-slate-850">
                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 flex-1 font-medium">
                        {s.message}
                      </p>
                      <button
                        onClick={() => setSelectedMessage(s)}
                        className="text-xs font-bold text-violet-400 hover:text-violet-300 bg-slate-850 hover:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-700 whitespace-nowrap cursor-pointer"
                      >
                        View
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-600 font-mono">{formatDate(s.createdAt)}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="text-xs text-slate-600 text-center pb-4">
          She Can Foundation Admin · {new Date().getFullYear()}
        </p>
      </main>

      {/* ── Message Detail Modal ────────────────────────────────────── */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMessage(null)}
              className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-bold bg-slate-850 px-2 py-1 rounded text-violet-400 border border-slate-800">
                    {selectedMessage.seqId}
                  </span>
                  <h3 className="font-extrabold text-white text-lg font-display">
                    Inquiry Details
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="p-1.5 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-1">Sender Name</span>
                    <span className="text-sm font-bold text-slate-100">{selectedMessage.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-1">Submission Date</span>
                    <span className="text-sm font-mono text-slate-300">{formatDate(selectedMessage.createdAt)}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-1">Email Address</span>
                    <a href={`mailto:${selectedMessage.email}`} className="text-sm font-bold text-violet-400 hover:underline">
                      {selectedMessage.email}
                    </a>
                  </div>
                </div>

                <div className="h-px bg-slate-800" />

                <div>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-2">Message</span>
                  <div className="bg-slate-950 border border-slate-850/80 rounded-2xl p-4 text-slate-300 text-sm leading-relaxed max-h-[220px] overflow-y-auto whitespace-pre-wrap selection:bg-violet-500/30 font-medium">
                    {selectedMessage.message}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/50 flex justify-end gap-3">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Regarding your inquiry to She Can Foundation (${selectedMessage.seqId})`}
                  className="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-violet-500/20 hover:opacity-95 text-xs transition-all cursor-pointer"
                >
                  Reply via Email
                </a>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="px-4 py-2.5 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Export ────────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1');

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
  };

  return authed
    ? <Dashboard onLogout={logout} />
    : <PasswordGate onAuth={() => setAuthed(true)} />;
}
