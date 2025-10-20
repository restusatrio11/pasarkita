import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Bell, 
  FileText, 
  TrendingUp, 
  User, 
  FileDown,
  Calendar,
  DollarSign,
  Package
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface User {
  username: string;
  storeName: string;
  status: 'approved' | 'pending';
  joinDate: string;
}

interface DashboardProps {
  user: User;
  onNavigate: (screen: 'dashboard' | 'transaction' | 'summary' | 'profile' | 'commodities') => void;
}

interface Transaction {
  id: string;
  commodity: string;
  quantity: number;
  price: number;
  total: number;
  date: string;
}

export default function Dashboard({ user, onNavigate }: DashboardProps) {
  const [notifications, setNotifications] = useState(0);
  const [summary, setSummary] = useState({
    today: 0,
    month: 0,
    year: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    const loadData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const transactions: Transaction[] = JSON.parse(localStorage.getItem('pasarkita_transactions') || '[]');
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const todayTotal = transactions
        .filter(t => t.date === today)
        .reduce((sum, t) => sum + t.total, 0);

      const monthTotal = transactions
        .filter(t => {
          const tDate = new Date(t.date);
          return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
        })
        .reduce((sum, t) => sum + t.total, 0);

      const yearTotal = transactions
        .filter(t => new Date(t.date).getFullYear() === currentYear)
        .reduce((sum, t) => sum + t.total, 0);

      setSummary({
        today: todayTotal,
        month: monthTotal,
        year: yearTotal,
      });
      
      setLoading(false);
    };

    loadData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const menuItems = [
    {
      icon: FileText,
      label: 'Catat Transaksi',
      color: 'bg-[#4CAF50]',
      screen: 'transaction' as const,
    },
    {
      icon: TrendingUp,
      label: 'Lihat Ringkasan',
      color: 'bg-[#2196F3]',
      screen: 'summary' as const,
    },
    {
      icon: Package,
      label: 'Kelola Komoditas',
      color: 'bg-[#FF9800]',
      screen: 'commodities' as const,
    },
    {
      icon: User,
      label: 'Profil Toko',
      color: 'bg-[#9C27B0]',
      screen: 'profile' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-8">
      {/* Header */}
      <div className="bg-[#4CAF50] pt-12 pb-24 px-6 rounded-b-[2rem]">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-white/90 text-sm mb-1">Selamat datang,</p>
            <h1 className="text-white text-2xl">{user.storeName}</h1>
          </div>
          <button 
            onClick={() => setNotifications(0)}
            className="relative p-2 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
          >
            <Bell className="w-6 h-6 text-white" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button>
        </div>

        {/* Summary Cards */}
        <div className="space-y-3">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-white p-4 rounded-2xl border-none shadow-lg">
              {loading ? (
                <div className="h-12 flex items-center justify-center">
                  <div className="w-6 h-6 border-3 border-[#4CAF50] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Total Hari Ini</p>
                    <p className="text-[#212121] text-xl">{formatCurrency(summary.today)}</p>
                  </div>
                  <div className="bg-[#E8F5E9] p-3 rounded-xl">
                    <Calendar className="w-6 h-6 text-[#4CAF50]" />
                  </div>
                </div>
              )}
            </Card>
          </motion.div>

          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white p-4 rounded-2xl border-none shadow-lg">
                {loading ? (
                  <div className="h-16 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-[#4CAF50] border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <>
                    <p className="text-gray-600 text-xs mb-2">Bulan Ini</p>
                    <p className="text-[#212121]">{formatCurrency(summary.month)}</p>
                  </>
                )}
              </Card>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-white p-4 rounded-2xl border-none shadow-lg">
                {loading ? (
                  <div className="h-16 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-[#4CAF50] border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <>
                    <p className="text-gray-600 text-xs mb-2">Tahun Ini</p>
                    <p className="text-[#212121]">{formatCurrency(summary.year)}</p>
                  </>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="px-6 -mt-12">
        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              onClick={() => onNavigate(item.screen)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              <div className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <p className="text-[#212121] text-sm text-center">{item.label}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mx-6 mt-6"
      >
        <Card className="bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] p-6 rounded-2xl border-none shadow-lg">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-xl">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/90 text-sm">Tips Hari Ini</p>
              <p className="text-white">Catat transaksi secara rutin untuk hasil terbaik!</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}