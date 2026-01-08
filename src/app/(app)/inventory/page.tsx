
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import * as XLSX from "xlsx";
import type { InventoryItem } from "@/app/lib/definitions";
import { useFirestore, useCollection } from "@/firebase";
import { collection, writeBatch, doc } from "firebase/firestore";

const DEMO_USER_ID = "local-user";

export default function ItemManagementPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const firestore = useFirestore();

  const inventoryCollectionRef = firestore
    ? collection(firestore, "users", DEMO_USER_ID, "inventory")
    : null;
  const { data: inventory = [], loading, error } = useCollection<InventoryItem>(inventoryCollectionRef);

  /**
   * Menangani unggahan file Excel untuk mengimpor item inventaris.
   * Fungsi ini membaca file, mem-parsing datanya, dan menyimpannya ke Firestore.
   */
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !firestore) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0]; // Ambil sheet pertama
        const worksheet = workbook.Sheets[sheetName];
        
        // Konversi sheet menjadi array dari array (setiap array dalam merepresentasikan satu baris)
        // Header: 1 berarti baris pertama adalah header, tapi kita akan mengabaikannya
        const json: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        // Petakan setiap baris ke objek InventoryItem
        // Kolom A (index 0) adalah nama, Kolom B (index 1) adalah stok
        const newItems: Omit<InventoryItem, 'id'>[] = json
          .slice(1) // Mulai dari baris kedua untuk mengabaikan header
          .map((row: any) => ({
            name: row[0] || "N/A", // Ambil data dari kolom A
            stock: parseInt(row[1]) || 0, // Ambil data dari kolom B
            sku: `SKU-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            category: "Uncategorized",
            reorderPoint: 10,
          }))
          .filter(item => item.name && item.name !== "N/A"); // Filter baris yang tidak memiliki nama

        // Simpan item baru ke Firestore menggunakan batch write untuk efisiensi
        if (newItems.length > 0 && firestore) {
          const batch = writeBatch(firestore);
          const inventoryCol = collection(firestore, "users", DEMO_USER_ID, "inventory");
          newItems.forEach((item) => {
            const docRef = doc(inventoryCol); // Biarkan Firestore membuat ID unik
            batch.set(docRef, item); 
          });
          await batch.commit();
          console.log(`${newItems.length} item berhasil diimpor dan disimpan.`);
          alert(`${newItems.length} item berhasil diimpor!`);
        }
      } catch (error) {
        console.error("Gagal memproses file Excel:", error);
        alert("Gagal memproses file. Pastikan formatnya benar (Kolom A: Nama, Kolom B: Stok).");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        accept=".xlsx, .xls"
      />
      <Tabs defaultValue="items">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="items">Kelola Item</TabsTrigger>
            <TabsTrigger value="stock_opname">Stok Opname</TabsTrigger>
            <TabsTrigger value="stock_transfer">Transfer Stok</TabsTrigger>
            <TabsTrigger value="stock_card">Kartu Stok</TabsTrigger>
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
             <Button size="sm" className="h-8 gap-1" onClick={triggerFileUpload}>
              Import dari Excel
            </Button>
            <Button size="sm" className="h-8 gap-1">
              Tambah Item
            </Button>
          </div>
        </div>
        <TabsContent value="items">
          <Card>
            <CardHeader>
              <CardTitle>Daftar Barang</CardTitle>
              <CardDescription>Gudang Mitra 1</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Item</TableHead>
                    <TableHead className="text-right">Total Stok</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading && (
                     <TableRow>
                      <TableCell colSpan={2} className="text-center">
                        Memuat data...
                      </TableCell>
                    </TableRow>
                  )}
                  {error && (
                     <TableRow>
                      <TableCell colSpan={2} className="text-center text-destructive">
                        Gagal memuat data: {error.message}
                      </TableCell>
                    </TableRow>
                  )}
                  {!loading && inventory.length > 0 ? (
                    inventory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-right">{item.stock}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    !loading && (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center">
                          Tidak ada barang di gudang. Silakan tambah item atau impor dari Excel.
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <div className="text-xs text-muted-foreground">
                Menampilkan <strong>{inventory.length}</strong> dari <strong>{inventory.length}</strong> barang
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="stock_opname">
          <Card>
            <CardHeader>
              <CardTitle>Stok Opname</CardTitle>
              <CardDescription>Lakukan pengecekan stok fisik barang.</CardDescription>
            </CardHeader>
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground">Fungsi stok opname akan tersedia di sini.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="stock_transfer">
          <Card>
            <CardHeader>
              <CardTitle>Transfer Stok</CardTitle>
              <CardDescription>Pindahkan stok barang antar gudang.</CardDescription>
            </CardHeader>
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground">Fungsi transfer stok akan tersedia di sini.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="stock_card">
          <Card>
            <CardHeader>
              <CardTitle>Kartu Stok</CardTitle>
              <CardDescription>Lihat riwayat mutasi untuk setiap item.</CardDescription>
            </CardHeader>
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground">Fungsi kartu stok akan tersedia di sini.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
