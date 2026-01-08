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

export default function StockPage() {
  return (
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
              <TableHead>Total Stok</TableHead>
              <TableHead>Gudang Mitra 1</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
              <TableRow>
                <TableCell colSpan={4} className="text-center">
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
  )
}
