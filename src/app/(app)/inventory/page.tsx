
"use client";

import { useState, useRef } from "react";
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

export default function ItemManagementPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      const newItems: InventoryItem[] = json
        .slice(0) // Start from the first row as per user request
        .map((row: any, index) => ({
          id: `item-${Date.now()}-${index}`,
          name: row[0] || "N/A", // A1 is name
          stock: parseInt(row[1]) || 0, // B1 is quantity
          sku: `SKU-${Date.now()}-${index}`,
          category: "Uncategorized",
          reorderPoint: 10,
        }))
        .filter(item => item.name !== "N/A"); // Filter out empty rows

      setInventory((prevInventory) => [...prevInventory, ...newItems]);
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
                  {inventory.length > 0 ? (
                    inventory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-right">{item.stock}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} className="text-center">
                        Tidak ada barang di gudang.
                      </TableCell>
                    </TableRow>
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
