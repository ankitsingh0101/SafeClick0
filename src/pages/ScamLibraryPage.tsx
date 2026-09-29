import { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Inbox } from 'lucide-react';
import ScamCard from '@/components/ScamCard';
import SideSheet from '@/components/SideSheet';
import { CardGridSkeleton } from '@/components/Skeletons';
import { useToast } from '@/context/ToastContext';
import { scamLibrary, type ScamEntry, type ScamCategory, type RiskLevel } from '@/lib/mockData';

const categories: (ScamCategory | 'All')[] = ['All', 'UPI Fraud', 'OTP Scam', 'Fake KYC', 'Lottery/Prize', 'Phishing Link', 'Fake Customer Care'];
const riskFilters: (RiskLevel | 'All')[] = ['All', 'safe', 'suspicious', 'scam'];

export default function ScamLibraryPage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ScamCategory | 'All'>('All');
  const [risk, setRisk] = useState<RiskLevel | 'All'>('All');
  const [selected, setSelected] = useState<ScamEntry | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    return scamLibrary.filter((s) => {
      const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || s.category === category;
      const matchRisk = risk === 'All' || s.risk === risk;
      return matchSearch && matchCat && matchRisk;
    });
  }, [search, category, risk]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-white">Scam Library</h1>
        <p className="text-sm text-gray-400 dark:text-gray-500">Browse, search and learn about common digital payment scams</p>
      </div>

      {/* Search + Filters */}
      <div className="card p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search scams by name or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search scams"
            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 pl-10 pr-4 py-2.5 text-sm focus:border-brand-500 outline-none transition-colors"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-sm text-gray-400 mr-1"><Filter className="h-4 w-4" /> Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-400 mr-1">Risk:</span>
          {riskFilters.map((r) => (
            <button
              key={r}
              onClick={() => setRisk(r)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                risk === r
                  ? 'bg-navy-700 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <CardGridSkeleton count={6} />
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <Inbox className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">No scams found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-400">{filtered.length} scam{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((scam) => (
              <ScamCard key={scam.id} scam={scam} onWhatToDo={(s) => { setSelected(s); showToast('Opening safety steps...', 'info'); }} />
            ))}
          </div>
        </>
      )}

      <SideSheet scam={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
