import { Card, CardContent } from "@/components/ui/card";
import coffee1 from "@/assets/coffee-1.jpg";
import coffee2 from "@/assets/coffee-2.jpg";
import coffee3 from "@/assets/coffee-3.jpg";

const menuItems = [
  {
    id: 1,
    name: "Cappuccino",
    description: "Espresso đậm đà kết hợp với sữa tươi và lớp foam mịn màng",
    price: "45.000đ",
    image: coffee1,
  },
  {
    id: 2,
    name: "Cold Brew",
    description: "Cà phê ủ lạnh 12 giờ, vị ngọt tự nhiên và hương thơm tinh tế",
    price: "55.000đ",
    image: coffee2,
  },
  {
    id: 3,
    name: "Espresso",
    description: "Shot espresso nguyên chất từ hạt Arabica cao cấp",
    price: "35.000đ",
    image: coffee3,
  },
];

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Thực Đơn Đặc Biệt
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Những ly cà phê được chế biến từ hạt cà phê nguyên chất, rang xay mỗi ngày
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {menuItems.map((item, index) => (
            <Card 
              key={item.id} 
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border-0 bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold">
                  {item.price}
                </div>
              </div>
              <CardContent className="p-6 space-y-3">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {item.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
