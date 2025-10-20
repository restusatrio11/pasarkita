import { motion } from 'motion/react';
import { ArrowLeft, User, Calendar, CheckCircle, Clock, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';

interface User {
  username: string;
  storeName: string;
  status: 'approved' | 'pending';
  joinDate: string;
}

interface ProfilePageProps {
  user: User;
  onBack: () => void;
  onLogout: () => void;
}

export default function ProfilePage({ user, onBack, onLogout }: ProfilePageProps) {
  return (
    <div className="min-h-screen bg-[#F1F8E9]">
      {/* Header */}
      <div className="bg-[#4CAF50] pt-12 pb-20 px-6 rounded-b-[2rem]">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-white text-2xl">Profil Toko</h1>
        </div>
        <p className="text-white/90 ml-14">Informasi akun Anda</p>
      </div>

      <div className="px-6 -mt-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Avatar Card */}
          <Card className="bg-white p-6 rounded-2xl shadow-lg border-none mb-4">
            <div className="flex flex-col items-center text-center">
              <div className="bg-[#E8F5E9] w-24 h-24 rounded-full flex items-center justify-center mb-4">
                <User className="w-12 h-12 text-[#4CAF50]" />
              </div>
              <h2 className="text-[#212121] text-xl mb-1">{user.storeName}</h2>
              <p className="text-gray-600 mb-3">@{user.username}</p>
              
              <Badge 
                className={`${
                  user.status === 'approved' 
                    ? 'bg-green-100 text-green-800 hover:bg-green-100' 
                    : 'bg-red-100 text-red-800 hover:bg-red-100'
                } border-none`}
              >
                {user.status === 'approved' ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Terverifikasi
                  </>
                ) : (
                  <>
                    <Clock className="w-3 h-3 mr-1" />
                    Menunggu Verifikasi
                  </>
                )}
              </Badge>
            </div>
          </Card>

          {/* Info Cards */}
          <div className="space-y-3 mb-6">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white p-4 rounded-xl shadow-md border-none">
                <div className="flex items-center gap-3">
                  <div className="bg-[#E8F5E9] p-3 rounded-xl">
                    <User className="w-5 h-5 text-[#4CAF50]" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Username</p>
                    <p className="text-[#212121]">{user.username}</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white p-4 rounded-xl shadow-md border-none">
                <div className="flex items-center gap-3">
                  <div className="bg-[#E8F5E9] p-3 rounded-xl">
                    <Calendar className="w-5 h-5 text-[#4CAF50]" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Tanggal Bergabung</p>
                    <p className="text-[#212121]">{user.joinDate}</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-white p-4 rounded-xl shadow-md border-none">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${
                    user.status === 'approved' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {user.status === 'approved' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Status Akun</p>
                    <p className="text-[#212121]">
                      {user.status === 'approved' ? 'Disetujui' : 'Menunggu Persetujuan'}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Info Banner */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-blue-50 border-blue-200 p-4 rounded-xl mb-6">
              <p className="text-blue-900 text-sm">
                💡 <span className="font-medium">Tips:</span> Pastikan data profil Anda selalu update untuk kemudahan verifikasi.
              </p>
            </Card>
          </motion.div>

          {/* Logout Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full h-12 border-2 border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-xl"
                >
                  <LogOut className="w-5 h-5 mr-2" />
                  Keluar
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="rounded-2xl">
                <AlertDialogHeader>
                  <AlertDialogTitle>Konfirmasi Keluar</AlertDialogTitle>
                  <AlertDialogDescription>
                    Apakah Anda yakin ingin keluar dari akun? Anda perlu login kembali untuk mengakses aplikasi.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="rounded-xl">Batal</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={onLogout}
                    className="bg-red-500 hover:bg-red-600 rounded-xl"
                  >
                    Ya, Keluar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
