import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Download, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner@2.0.3';

interface SummaryPageProps {
  onBack: () => void;
}

interface Transaction {
  id: string;
  commodity: string;
  quantity: number;
  price: number;
  total: number;
  date: string;
}

export default function SummaryPage({ onBack }: SummaryPageProps) {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState('daily');

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const data: Transaction[] = JSON.parse(localStorage.getItem('pasarkita_transactions') || '[]');
    setTransactions(data);
    setLoading(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getDailyData = () => {
    const today = new Date().toISOString().split('T')[0];
    const filtered = transactions.filter(t => t.date === today);
    const total = filtered.reduce((sum, t) => sum + t.total, 0);
    return { transactions: filtered, total };
  };

  const getMonthlyData = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const filtered = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
    });
    
    const total = filtered.reduce((sum, t) => sum + t.total, 0);
    return { transactions: filtered, total };
  };

  const getYearlyData = () => {
    const currentYear = new Date().getFullYear();
    const filtered = transactions.filter(t => new Date(t.date).getFullYear() === currentYear);
    const total = filtered.reduce((sum, t) => sum + t.total, 0);
    return { transactions: filtered, total };
  };

  const getChartData = () => {
    if (activeTab === 'daily') {
      const data = getDailyData();
      return data.transactions.map(t => ({
        name: t.commodity.substring(0, 10),
        value: t.total,
      }));
    } else if (activeTab === 'monthly') {
      // Group by day of month
      const data = getMonthlyData();
      const grouped: { [key: string]: number } = {};
      
      data.transactions.forEach(t => {
        const day = new Date(t.date).getDate();
        const key = `Tgl ${day}`;
        grouped[key] = (grouped[key] || 0) + t.total;
      });
      
      return Object.entries(grouped).map(([name, value]) => ({ name, value }));
    } else {
      // Group by month
      const data = getYearlyData();
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const grouped: { [key: number]: number } = {};
      
      data.transactions.forEach(t => {
        const month = new Date(t.date).getMonth();
        grouped[month] = (grouped[month] || 0) + t.total;
      });
      
      return Object.entries(grouped).map(([month, value]) => ({
        name: monthNames[parseInt(month)],
        value,
      }));
    }
  };

  const getCurrentData = () => {
    if (activeTab === 'daily') return getDailyData();
    if (activeTab === 'monthly') return getMonthlyData();
    return getYearlyData();
  };

  const handleExportPDF = () => {
    toast.info('Fitur export PDF dalam pengembangan');
  };

  const currentData = getCurrentData();
  const chartData = getChartData();

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-8">
      {/* Header */}
      <div className="bg-[#4CAF50] pt-12 pb-8 px-6 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-2xl">Ringkasan</h1>
          </div>
          <Button
            onClick={handleExportPDF}
            size="sm"
            className="bg-white/20 hover:bg-white/30 text-white border-none rounded-xl"
          >
            <Download className="w-4 h-4 mr-2" />
            PDF
          </Button>
        </div>
        <p className="text-white/90 ml-14">Lihat laporan penjualan</p>
      </div>

      <div className="px-6 py-6">
        {loading ? (
          <Card className="bg-white p-8 rounded-2xl shadow-lg border-none flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 text-[#4CAF50] animate-spin mx-auto mb-2" />
              <p className="text-gray-600">Sedang mengambil data...</p>
            </div>
          </Card>
        ) : (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white rounded-xl p-1 shadow-md mb-6">
                <TabsTrigger value="daily" className="rounded-lg">Harian</TabsTrigger>
                <TabsTrigger value="monthly" className="rounded-lg">Bulanan</TabsTrigger>
                <TabsTrigger value="yearly" className="rounded-lg">Tahunan</TabsTrigger>
              </TabsList>

              {/* Total Summary */}
              <Card className="bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] p-6 rounded-2xl shadow-lg border-none mb-6">
                <p className="text-white/90 mb-2">
                  Total {activeTab === 'daily' ? 'Hari Ini' : activeTab === 'monthly' ? 'Bulan Ini' : 'Tahun Ini'}
                </p>
                <p className="text-white text-3xl">{formatCurrency(currentData.total)}</p>
                <p className="text-white/80 text-sm mt-2">
                  {currentData.transactions.length} transaksi
                </p>
              </Card>

              {/* Chart */}
              {chartData.length > 0 && (
                <Card className="bg-white p-4 rounded-2xl shadow-lg border-none mb-6">
                  <h3 className="text-[#212121] mb-4">Grafik Penjualan</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '8px' }}
                      />
                      <Bar dataKey="value" fill="#4CAF50" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              )}

              {/* Transaction List */}
              <TabsContent value={activeTab} className="mt-0">
                <Card className="bg-white p-4 rounded-2xl shadow-lg border-none">
                  <h3 className="text-[#212121] mb-4">Daftar Transaksi</h3>
                  
                  {currentData.transactions.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>Belum ada transaksi</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {currentData.transactions.map((transaction) => (
                        <motion.div
                          key={transaction.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="bg-gray-50 p-4 rounded-xl"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="text-[#212121]">{transaction.commodity}</p>
                              <p className="text-gray-600 text-sm">
                                {transaction.quantity} × {formatCurrency(transaction.price)}
                              </p>
                            </div>
                            <p className="text-[#4CAF50]">{formatCurrency(transaction.total)}</p>
                          </div>
                          <p className="text-gray-500 text-xs">{formatDate(transaction.date)}</p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </div>
    </div>
  );
}
