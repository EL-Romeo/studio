
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Logo from "@/components/logo";
import { useAuth } from "@/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin");
  const [role, setRole] = useState("salesperson");
  const { toast } = useToast();

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSignUp = async () => {
    if (!auth) return;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (error: any) {
      handleAuthError(error, "signup");
    }
  };

  const handleSignIn = async () => {
    if (!auth) {
      toast({
        variant: "destructive",
        title: "Layanan Autentikasi Tidak Tersedia",
        description: "Harap segarkan halaman dan coba lagi.",
      });
      return;
    }

    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "Input Tidak Lengkap",
        description: "Mohon masukkan email dan password.",
      });
      return;
    }

    if (!validateEmail(email)) {
      toast({
        variant: "destructive",
        title: "Format Email Salah",
        description: "Mohon masukkan alamat email yang valid.",
      });
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        // Jika pengguna tidak ditemukan, coba daftarkan sebagai pengguna baru
        await handleSignUp();
      } else {
        handleAuthError(error, "signin");
      }
    }
  };

  const handleAuthError = (error: any, context: "signin" | "signup") => {
    console.error(`Error during ${context}:`, error);
    let title = context === "signin" ? "Gagal Masuk" : "Gagal Mendaftar";
    let description = "Terjadi kesalahan yang tidak diketahui.";

    switch (error.code) {
      case 'auth/configuration-not-found':
        title = "Konfigurasi Firebase Belum Selesai";
        description = "METODE LOGIN NONAKTIF: Anda harus mengaktifkan 'Email/Password' sebagai metode login di Firebase Console proyek Anda.";
        break;
      case 'auth/invalid-email':
        description = "Format email yang Anda masukkan tidak valid.";
        break;
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        description = "Email atau password yang Anda masukkan salah.";
        break;
      case 'auth/email-already-in-use':
        description = "Email ini sudah terdaftar. Silakan coba masuk.";
        break;
      case 'auth/weak-password':
        description = "Password terlalu lemah. Gunakan minimal 6 karakter.";
        break;
      default:
        description = `Terjadi kesalahan: ${error.message}`;
        break;
    }

    toast({
      variant: "destructive",
      title: title,
      description: description,
    });
  };


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-6 flex items-center gap-2 text-2xl font-bold text-foreground">
        <Logo className="h-8 w-8" />
        <h1 className="font-headline text-2xl">VentaPro</h1>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Masukkan kredensial Anda untuk mengakses akun Anda.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="sales@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Role</Label>
            <RadioGroup
              defaultValue="salesperson"
              className="flex gap-4"
              value={role}
              onValueChange={setRole}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="salesperson" id="r1" />
                <Label htmlFor="r1">Salesperson</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="partner" id="r2" />
                <Label htmlFor="r2">Partner</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" onClick={handleSignIn}>
            Sign in
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            Belum punya akun?{" "}
            <Button variant="link" className="p-0 h-auto" onClick={handleSignUp}>
              Sign up
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
