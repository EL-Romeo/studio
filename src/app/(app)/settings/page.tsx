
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
    <Tabs defaultValue="user">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="user">User</TabsTrigger>
        <TabsTrigger value="theme">Tema</TabsTrigger>
      </TabsList>
      <TabsContent value="user">
        <Card>
          <CardHeader>
            <CardTitle>Manajemen Pengguna</CardTitle>
            <CardDescription>
              Kelola pengguna dan hak akses. Setiap pengguna akan memiliki gudang yang terkait.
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
