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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { purchases } from "@/app/lib/placeholder-data"

function statusToVariant(status: 'Received' | 'Ordered' | 'Pending'): "default" | "secondary" | "outline" {
    switch (status) {
        case 'Received':
            return 'default'
        case 'Ordered':
            return 'secondary'
        case 'Pending':
            return 'outline'
    }
}

export default function PurchasesPage() {
  return (
    <Tabs defaultValue="list">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="list">Daftar Pembelian</TabsTrigger>
          <TabsTrigger value="report">Laporan Pembelian</TabsTrigger>
          <TabsTrigger value="category_report">Laporan per Kategori</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Button>Pembelian Baru</Button>
        </div>
      </div>
      <TabsContent value="list">
        <Card>
          <CardHeader>
            <CardTitle>Pembelian</CardTitle>
            <CardDescription>Kelola pesanan pembelian Anda.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No. PO</TableHead>
                  <TableHead>Pemasok</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                  <TableHead>
                    <span className="sr-only">Aksi</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchases.map((purchase) => (
                  <TableRow key={purchase.id}>
                    <TableCell className="font-medium">{purchase.id}</TableCell>
                    <TableCell>{purchase.supplierName}</TableCell>
                    <TableCell>
                      <Badge variant={statusToVariant(purchase.status)}>{purchase.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(purchase.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">${purchase.total.toFixed(2)}</TableCell>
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
              Menampilkan <strong>1-{purchases.length}</strong> dari <strong>{purchases.length}</strong> pembelian
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="report">
        <Card>
          <CardHeader>
            <CardTitle>Laporan Pembelian</CardTitle>
            <CardDescription>Ringkasan laporan pembelian Anda.</CardDescription>
          </CardHeader>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Fungsi laporan pembelian akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="category_report">
        <Card>
          <CardHeader>
            <CardTitle>Laporan Pembelian per Kategori</CardTitle>
            <CardDescription>Rincian pembelian berdasarkan kategori produk.</CardDescription>
          </CardHeader>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Fungsi laporan pembelian per kategori akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}