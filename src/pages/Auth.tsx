import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/waste-collection-hero.jpg";
import { Leaf, Mail, Lock, User } from "lucide-react";

const Auth = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Authentication logic will be implemented later
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Authentication logic will be implemented later
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Image (2/3) */}
      <div className="hidden lg:flex lg:w-2/3 relative overflow-hidden">
        <img
          src={heroImage}
          alt="Waste Collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/30" />
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-10 h-10" />
              <h1 className="text-4xl font-bold">EcoCollect</h1>
            </div>
            <p className="text-lg text-white/90 max-w-md">
              Bergabunglah dengan revolusi pengelolaan sampah yang berkelanjutan. 
              Jadwalkan penjemputan sampah Anda dengan mudah dan berkontribusi untuk lingkungan yang lebih bersih.
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Form (1/3) */}
      <div className="w-full lg:w-1/3 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <Leaf className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">EcoCollect</h1>
          </div>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="signin" className="transition-all">
                Masuk
              </TabsTrigger>
              <TabsTrigger value="signup" className="transition-all">
                Daftar
              </TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <Card className="border-0 shadow-none">
                <form onSubmit={handleSignIn} className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-foreground">
                      Selamat Datang Kembali
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Masuk ke akun Anda untuk melanjutkan
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email" className="text-foreground">
                        Email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signin-email"
                          type="email"
                          placeholder="nama@email.com"
                          className="pl-10 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signin-password" className="text-foreground">
                        Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signin-password"
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-accent transition-all"
                      disabled={isLoading}
                    >
                      {isLoading ? "Memproses..." : "Masuk"}
                    </Button>
                  </div>
                </form>
              </Card>
            </TabsContent>

            <TabsContent value="signup">
              <Card className="border-0 shadow-none">
                <form onSubmit={handleSignUp} className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-foreground">
                      Buat Akun Baru
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Daftar untuk memulai perjalanan ramah lingkungan Anda
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name" className="text-foreground">
                        Nama Lengkap
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-name"
                          type="text"
                          placeholder="Nama Anda"
                          className="pl-10 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-foreground">
                        Email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="nama@email.com"
                          className="pl-10 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-foreground">
                        Password
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-accent transition-all"
                      disabled={isLoading}
                    >
                      {isLoading ? "Memproses..." : "Daftar"}
                    </Button>
                  </div>
                </form>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Auth;
