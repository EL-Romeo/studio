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
import { inventory } from "@/app/lib/placeholder-data"

export default function ItemManagementPage() {
  return (
    <Tabs defaultValue="items">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="items">Kelola Item</TabsTrigger>
          <TabsTrigger value="stok">Stok</TabsTrigger>
          <TabsTrigger value="stock_opname">Stok Opname</TabsTrigger>
          <TabsTrigger value="stock_transfer">Transfer Stok</TabsTrigger>
          <TabsTrigger value="stock_card">Kartu Stok</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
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
       <TabsContent value="stok">
        <Card>
          <CardHeader>
            <CardTitle>Stok Semua Gudang</CardTitle>
            <CardDescription>
              Daftar semua barang dari semua gudang.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Barang</TableHead>
                  <TableHead>Nama Gudang</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 <TableRow>
                    <TableCell colSpan={3} className="text-center">
                      Belum ada data stok barang.
                    </TableCell>
                  </TableRow>
              </TableBody>
            </Table>
          </CardContent>
           <CardFooter>
            <div className="text-xs text-muted-foreground">
              Menampilkan <strong>0</strong> barang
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
  )
}
