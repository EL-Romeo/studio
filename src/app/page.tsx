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

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-6 flex items-center gap-2 text-2xl font-bold text-primary">
        <Logo className="h-8 w-8" />
        <h1 className="font-headline">NEO GROSIR</h1>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your credentials to access your account.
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
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
          <div className="grid gap-2">
            <Label>Role</Label>
            <RadioGroup defaultValue="salesperson" className="flex gap-4">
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
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
            <Link href="/dashboard">Sign in</Link>
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="#"
              className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              Contact Admin
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
