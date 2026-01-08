
"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Logo from "@/components/logo";

export default function RedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-6 flex items-center gap-2 text-2xl font-bold text-foreground">
        <Logo className="h-8 w-8 animate-spin" />
        <h1 className="font-headline text-2xl">NEO GROSIR MADIUN</h1>
      </div>
      <p className="text-muted-foreground">Mengarahkan ke dasbor...</p>
    </div>
  );
}
