import { MoreHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { sales } from "@/app/lib/placeholder-data"

function statusToVariant(status: 'Paid' | 'Pending' | 'Overdue'): "default" | "secondary" | "destructive" {
    switch (status) {
        case 'Paid':
            return 'default'
        case 'Pending':
            return 'secondary'
        case 'Overdue':
            return 'destructive'
    }
}

export default function SalesPage() {
  return (
    <Tabs defaultValue="list">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="list">Daftar Penjualan</TabsTrigger>
          <TabsTrigger value="report">Laporan Penjualan</TabsTrigger>
          <TabsTrigger value="category_report">Laporan per Kategori</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Penjualan Baru</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Tambah Penjualan Baru</DialogTitle>
                <DialogDescription>
                  Masukkan detail untuk penjualan baru. Klik simpan jika sudah selesai.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="customerName" className="text-right">
                    Pelanggan
                  </Label>
                  <Input id="customerName" placeholder="John Doe" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="total" className="text-right">
                    Jumlah
                  </Label>
                  <Input id="total" type="number" placeholder="150.00" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Simpan Penjualan</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <TabsContent value="list">
        <Card>
          <CardHeader>
            <CardTitle>Penjualan</CardTitle>
            <CardDescription>Kelola transaksi penjualan Anda.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Pelanggan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                  <TableHead>
                    <span className="sr-only">Aksi</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">{sale.id}</TableCell>
                    <TableCell>{sale.customerName}</TableCell>
                    <TableCell>
                      <Badge variant={statusToVariant(sale.status)}>{sale.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(sale.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">${sale.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                          <DropdownMenuItem>Ubah</DropdownMenuItem>
                          <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Hapus</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Menampilkan <strong>1-{sales.length}</strong> dari <strong>{sales.length}</strong> penjualan
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="report">
        <Card>
          <CardHeader>
            <CardTitle>Laporan Penjualan</CardTitle>
            <CardDescription>Ringkasan laporan penjualan Anda.</CardDescription>
          </CardHeader>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Fungsi laporan penjualan akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="category_report">
        <Card>
          <CardHeader>
            <CardTitle>Laporan Penjualan per Kategori</CardTitle>
            <CardDescription>Rincian penjualan berdasarkan kategori produk.</CardDescription>
          </CardHeader>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Fungsi laporan penjualan per kategori akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
