import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingBag, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

interface User {
  username: string;
  storeName: string;
  status: "approved" | "pending";
  joinDate: string;
}

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    storeName: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const endpoint =
      "/api/macros/s/AKfycbxdguolt2CJplXVNqw4uM7hbl6_RZf9jUHMS2MwobOfegVHmbC3BMXTc0p0ursa77Vo/exec"; // ganti dgn URL web app kamu
    const action = isLogin ? "login" : "register";
    const payload = {
      action,
      username: formData.username,
      password: formData.password,
      storeName: formData.storeName,
    };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (isLogin) {
        if (data.success) {
          if (data.status === "pending") {
            toast.warning("Akun Anda belum diverifikasi oleh admin.");
          } else {
            toast.success("Berhasil masuk!");
            onLogin({
              username: formData.username,
              storeName: data.storeName,
              status: data.status,
              joinDate: data.joinDate,
            });
          }
        } else {
          toast.error(data.message || "Login gagal");
        }
      } else {
        if (data.success) {
          toast.success(data.message);
          setIsLogin(true);
        } else {
          toast.error("Gagal mendaftar");
        }
      }
    } catch (error) {
      toast.error("Terjadi kesalahan koneksi");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#4CAF50] to-[#66BB6A] flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-3 mb-8"
      >
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <ShoppingBag className="w-12 h-12 text-[#4CAF50]" strokeWidth={2.5} />
        </div>
        <h1 className="text-white text-3xl tracking-tight">PasarKita</h1>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-[#212121] text-2xl mb-2">
            {isLogin ? "Masuk ke Akun Anda" : "Daftar Akun Baru"}
          </h2>
          <p className="text-gray-600 mb-6">
            {isLogin
              ? "Kelola transaksi toko Anda"
              : "Mulai catat transaksi Anda"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="storeName">Nama Toko</Label>
                <Input
                  id="storeName"
                  type="text"
                  placeholder="Toko Sayur Segar"
                  value={formData.storeName}
                  onChange={(e) =>
                    setFormData({ ...formData, storeName: e.target.value })
                  }
                  required
                  className="rounded-xl h-12"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                required
                className="rounded-xl h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                  className="rounded-xl h-12 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#4CAF50] hover:bg-[#45a049] text-white rounded-xl mt-6"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Memproses...
                </>
              ) : isLogin ? (
                "Masuk"
              ) : (
                "Daftar"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#4CAF50] hover:underline"
            >
              {isLogin
                ? "Belum punya akun? Daftar sekarang"
                : "Sudah punya akun? Masuk"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
