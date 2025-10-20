import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Edit2, Trash2, Loader2, Package } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { toast } from 'sonner@2.0.3';

interface CommodityManagementProps {
  onBack: () => void;
}

export interface Commodity {
  id: string;
  name: string;
  price: number;
  unit: string;
}

const defaultCommodities: Commodity[] = [
  { id: '1', name: 'Beras Premium', price: 15000, unit: 'kg' },
  { id: '2', name: 'Gula Pasir', price: 12000, unit: 'kg' },
  { id: '3', name: 'Minyak Goreng', price: 14000, unit: 'liter' },
  { id: '4', name: 'Telur Ayam', price: 28000, unit: 'kg' },
  { id: '5', name: 'Daging Ayam', price: 35000, unit: 'kg' },
  { id: '6', name: 'Daging Sapi', price: 120000, unit: 'kg' },
  { id: '7', name: 'Cabai Merah', price: 40000, unit: 'kg' },
  { id: '8', name: 'Bawang Merah', price: 35000, unit: 'kg' },
  { id: '9', name: 'Bawang Putih', price: 30000, unit: 'kg' },
  { id: '10', name: 'Tomat', price: 8000, unit: 'kg' },
  { id: '11', name: 'Kentang', price: 12000, unit: 'kg' },
  { id: '12', name: 'Wortel', price: 10000, unit: 'kg' },
];

export default function CommodityManagement({ onBack }: CommodityManagementProps) {
  const [commodities, setCommodities] = useState<Commodity[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingCommodity, setEditingCommodity] = useState<Commodity | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    unit: 'kg',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCommodities();
  }, []);

  const loadCommodities = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const saved = localStorage.getItem('pasarkita_commodities');
    if (saved) {
      setCommodities(JSON.parse(saved));
    } else {
      // Initialize with default commodities
      localStorage.setItem('pasarkita_commodities', JSON.stringify(defaultCommodities));
      setCommodities(defaultCommodities);
    }
    setLoading(false);
  };

  const handleOpenDialog = (commodity?: Commodity) => {
    if (commodity) {
      setEditingCommodity(commodity);
      setFormData({
        name: commodity.name,
        price: commodity.price.toString(),
        unit: commodity.unit,
      });
    } else {
      setEditingCommodity(null);
      setFormData({
        name: '',
        price: '',
        unit: 'kg',
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingCommodity(null);
    setFormData({
      name: '',
      price: '',
      unit: 'kg',
    });
  };

  const handleSave = async () => {
    if (!formData.name || !formData.price) {
      toast.error('Nama dan harga harus diisi!');
      return;
    }

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    let updatedCommodities: Commodity[];

    if (editingCommodity) {
      // Update existing
      updatedCommodities = commodities.map(c =>
        c.id === editingCommodity.id
          ? { ...c, name: formData.name, price: parseFloat(formData.price), unit: formData.unit }
          : c
      );
      toast.success('Komoditas berhasil diperbarui!');
    } else {
      // Add new
      const newCommodity: Commodity = {
        id: Date.now().toString(),
        name: formData.name,
        price: parseFloat(formData.price),
        unit: formData.unit,
      };
      updatedCommodities = [...commodities, newCommodity];
      toast.success('Komoditas berhasil ditambahkan!');
    }

    localStorage.setItem('pasarkita_commodities', JSON.stringify(updatedCommodities));
    setCommodities(updatedCommodities);
    setSaving(false);
    handleCloseDialog();
  };

  const handleDelete = async () => {
    if (!deletingId) return;

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 600));

    const updatedCommodities = commodities.filter(c => c.id !== deletingId);
    localStorage.setItem('pasarkita_commodities', JSON.stringify(updatedCommodities));
    setCommodities(updatedCommodities);
    
    toast.success('Komoditas berhasil dihapus!');
    setSaving(false);
    setDeleteDialogOpen(false);
    setDeletingId(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
            <h1 className="text-white text-2xl">Kelola Komoditas</h1>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => handleOpenDialog()}
                size="sm"
                className="bg-white text-[#4CAF50] hover:bg-white/90 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingCommodity ? 'Edit Komoditas' : 'Tambah Komoditas'}
                </DialogTitle>
                <DialogDescription>
                  {editingCommodity 
                    ? 'Perbarui informasi komoditas'
                    : 'Tambahkan komoditas baru ke daftar'
                  }
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Komoditas</Label>
                  <Input
                    id="name"
                    placeholder="Contoh: Beras Premium"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-xl h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Harga</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="15000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="rounded-xl h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit">Satuan</Label>
                  <Input
                    id="unit"
                    placeholder="kg / liter / pcs"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="rounded-xl h-11"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseDialog}
                  className="rounded-xl"
                >
                  Batal
                </Button>
                <Button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-[#4CAF50] hover:bg-[#45a049] rounded-xl"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    editingCommodity ? 'Perbarui' : 'Simpan'
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <p className="text-white/90 ml-14">Tambah, edit, atau hapus komoditas</p>
      </div>

      <div className="px-6 py-6">
        {loading ? (
          <Card className="bg-white p-8 rounded-2xl shadow-lg border-none flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 text-[#4CAF50] animate-spin mx-auto mb-2" />
              <p className="text-gray-600">Memuat data...</p>
            </div>
          </Card>
        ) : commodities.length === 0 ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <Card className="bg-white p-12 rounded-2xl shadow-lg border-none text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-[#212121] text-lg mb-2">Belum ada komoditas</h3>
              <p className="text-gray-600 mb-6">
                Tambahkan komoditas pertama Anda
              </p>
              <Button
                onClick={() => handleOpenDialog()}
                className="bg-[#4CAF50] hover:bg-[#45a049] rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah Komoditas
              </Button>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-3"
          >
            {commodities.map((commodity, index) => (
              <motion.div
                key={commodity.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="bg-white p-4 rounded-xl shadow-md border-none">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="bg-[#E8F5E9] p-3 rounded-xl">
                        <Package className="w-5 h-5 text-[#4CAF50]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-[#212121]">{commodity.name}</h3>
                        <p className="text-gray-600 text-sm">
                          {formatCurrency(commodity.price)} / {commodity.unit}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleOpenDialog(commodity)}
                        className="hover:bg-blue-50 text-blue-600 rounded-lg"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setDeletingId(commodity.id);
                          setDeleteDialogOpen(true);
                        }}
                        className="hover:bg-red-50 text-red-600 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Info Card */}
        {commodities.length > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            <Card className="bg-blue-50 border-blue-200 p-4 rounded-xl">
              <p className="text-blue-900 text-sm">
                💡 <span className="font-medium">Tips:</span> Perbarui harga komoditas secara berkala untuk hasil yang akurat.
              </p>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Komoditas</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus komoditas ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel 
              onClick={() => setDeletingId(null)}
              className="rounded-xl"
            >
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={saving}
              className="bg-red-500 hover:bg-red-600 rounded-xl"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Menghapus...
                </>
              ) : (
                'Ya, Hapus'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
