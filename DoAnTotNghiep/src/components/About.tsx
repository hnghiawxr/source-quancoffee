import { Coffee, Heart, Star } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Hạt Cà Phê Cao Cấp",
    description: "100% Arabica nhập khẩu từ những vùng đất nổi tiếng",
  },
  {
    icon: Heart,
    title: "Pha Chế Tận Tâm",
    description: "Đội ngũ barista chuyên nghiệp với nhiều năm kinh nghiệm",
  },
  {
    icon: Star,
    title: "Không Gian Ấm Cúng",
    description: "Thiết kế hiện đại, thoải mái cho mọi cuộc gặp gỡ",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Về The Aroma
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Được thành lập từ năm 2020, The Aroma là nơi hội tụ của những người yêu thích 
                cà phê chất lượng. Chúng tôi tin rằng mỗi tách cà phê không chỉ là thức uống, 
                mà còn là nghệ thuật và trải nghiệm.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Với đam mê và tận tâm, chúng tôi mang đến những hương vị cà phê đặc biệt, 
                được chế biến từ hạt cà phê nguyên chất và pha chế bởi những barista tài năng.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 gap-6 pt-6">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex gap-4 items-start group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Khách hàng thân thiết</div>
              </div>
              <div className="bg-card p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Loại thức uống</div>
              </div>
              <div className="bg-card p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl font-bold text-primary mb-2">5</div>
                <div className="text-muted-foreground">Năm kinh nghiệm</div>
              </div>
              <div className="bg-card p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Hài lòng</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
