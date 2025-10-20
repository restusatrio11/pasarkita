import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { toast } from 'sonner@2.0.3';

interface TransactionFormProps {
  onBack: () => void;
}

interface Commodity {
  id: string;
  name: string;
  price: number;
  unit: string;
}

export default function TransactionForm({ onBack }: TransactionFormProps) {
  const [loading, setLoading] = useState(false);
  const [commodities, setCommodities] = useState<Commodity[]>([]);
  const [formData, setFormData] = useState({
    commodity: '',
    quantity: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    // Load commodities from localStorage
    const saved = localStorage.getItem('pasarkita_commodities');
    if (saved) {
      setCommodities(JSON.parse(saved));
    }
  }, []);

  const selectedCommodity = commodities.find(c => c.name === formData.commodity);
  const total = selectedCommodity ? selectedCommodity.price * parseFloat(formData.quantity || '0') : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate saving to backend
    await new Promise(resolve => setTimeout(resolve, 1000));

    const transaction = {
      id: Date.now().toString(),
      commodity: formData.commodity,
      quantity: parseFloat(formData.quantity),
      price: selectedCommodity?.price || 0,
      total: total,
      date: formData.date,
    };

    const transactions = JSON.parse(localStorage.getItem('pasarkita_transactions') || '[]');
    transactions.push(transaction);
    localStorage.setItem('pasarkita_transactions', JSON.stringify(transactions));

    setLoading(false);
    toast.success('Transaksi berhasil disimpan!');
    
    // Reset form
    setFormData({
      commodity: '',
      quantity: '',
      date: new Date().toISOString().split('T')[0],
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9]">
      {/* Header */}
      <div className="bg-[#4CAF50] pt-12 pb-8 px-6 rounded-b-[2rem]">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-white text-2xl">Tambah Transaksi</h1>
        </div>
        <p className="text-white/90 ml-14">Catat penjualan hari ini</p>
      </div>

      <div className="px-6 py-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-white p-6 rounded-2xl shadow-lg border-none">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Commodity Select */}
              <div className="space-y-2">
                <Label htmlFor="commodity">Pilih Komoditas</Label>
                <Select
                  value={formData.commodity}
                  onValueChange={(value) => setFormData({ ...formData, commodity: value })}
                  required
                >
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Pilih komoditas..." />
                  </SelectTrigger>
                  <SelectContent>
                    {commodities.map((commodity) => (
                      <SelectItem key={commodity.name} value={commodity.name}>
                        {commodity.name} - {formatCurrency(commodity.price)}/{commodity.unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <Label htmlFor="quantity">
                  Jumlah {selectedCommodity ? `(${selectedCommodity.unit})` : ''}
                </Label>
                <Input
                  id="quantity"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
              </div>

              {/* Price (Auto-filled) */}
              {selectedCommodity && (
                <div className="space-y-2">
                  <Label>Harga per {selectedCommodity.unit}</Label>
                  <div className="h-12 px-4 rounded-xl bg-gray-50 flex items-center text-gray-700">
                    {formatCurrency(selectedCommodity.price)}
                  </div>
                </div>
              )}

              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="date">Tanggal</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                />
              </div>

              {/* Total (Auto-calculated) */}
              {formData.quantity && selectedCommodity && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-[#E8F5E9] p-4 rounded-xl"
                >
                  <p className="text-gray-600 text-sm mb-1">Total Harga</p>
                  <p className="text-[#4CAF50] text-2xl">
                    {formatCurrency(total)}
                  </p>
                </motion.div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading || !formData.commodity || !formData.quantity}
                className="w-full h-12 bg-[#4CAF50] hover:bg-[#45a049] text-white rounded-xl mt-6"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Simpan Transaksi
                  </>
                )}
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="mt-4"
        >
          <Card className="bg-blue-50 border-blue-200 p-4 rounded-xl">
            <p className="text-blue-900 text-sm">
              💡 <span className="font-medium">Tips:</span> Pastikan data yang dimasukkan sudah benar sebelum disimpan.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}