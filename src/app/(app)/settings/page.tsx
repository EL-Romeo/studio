
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function SettingsPage() {
  return (
    <Tabs defaultValue="warehouse">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="warehouse">Gudang</TabsTrigger>
        <TabsTrigger value="user">User</TabsTrigger>
        <TabsTrigger value="theme">Tema</TabsTrigger>
      </TabsList>
      <TabsContent value="warehouse">
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Gudang</CardTitle>
            <CardDescription>
              Kelola daftar gudang Anda di sini.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-center py-12">
            <p className="text-muted-foreground">Fungsi pengaturan gudang akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="user">
        <Card>
          <CardHeader>
            <CardTitle>Manajemen Pengguna</CardTitle>
            <CardDescription>
              Kelola pengguna dan hak akses.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-center py-12">
            <p className="text-muted-foreground">Fungsi manajemen pengguna akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="theme">
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Tema</CardTitle>
            <CardDescription>
              Sesuaikan tampilan aplikasi agar sesuai dengan preferensi Anda.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-center py-12">
            <p className="text-muted-foreground">Fungsi pengaturan tema akan tersedia di sini.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
