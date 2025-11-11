import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Leaf, Recycle, Calendar, Truck } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center text-center space-y-8">
          <div className="flex items-center gap-3">
            <Leaf className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold text-foreground">EcoCollect</h1>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground max-w-3xl">
            Layanan Penjemputan Sampah yang Ramah Lingkungan
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl">
            Bergabunglah dengan kami untuk menciptakan lingkungan yang lebih bersih dan berkelanjutan. 
            Jadwalkan penjemputan sampah Anda dengan mudah dan berkontribusi untuk masa depan yang lebih hijau.
          </p>

          <div className="flex gap-4 mt-8">
            <Button 
              size="lg" 
              onClick={() => navigate("/auth")}
              className="bg-primary hover:bg-accent transition-all"
            >
              Mulai Sekarang
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary text-primary hover:bg-secondary"
            >
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-card hover:shadow-lg transition-all">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Jadwal Fleksibel</h3>
            <p className="text-muted-foreground">
              Atur jadwal penjemputan sesuai kebutuhan Anda dengan mudah
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-card hover:shadow-lg transition-all">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Truck className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Penjemputan Tepat Waktu</h3>
            <p className="text-muted-foreground">
              Layanan penjemputan yang dapat diandalkan dan tepat waktu
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-card hover:shadow-lg transition-all">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Recycle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Ramah Lingkungan</h3>
            <p className="text-muted-foreground">
              Pengelolaan sampah yang bertanggung jawab dan berkelanjutan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
