import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: MapPin,
    title: "Địa chỉ",
    content: "123 Đường Nguyễn Huệ, Quận 1, TP.HCM",
  },
  {
    icon: Phone,
    title: "Điện thoại",
    content: "0901 234 567",
  },
  {
    icon: Clock,
    title: "Giờ mở cửa",
    content: "7:00 - 22:00 (Hằng ngày)",
  },
  {
    icon: Mail,
    title: "Email",
    content: "hello@thearoma.vn",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Liên Hệ Với Chúng Tôi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hãy ghé thăm hoặc liên hệ với chúng tôi. Chúng tôi luôn sẵn sàng phục vụ bạn!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-muted rounded-xl h-64 flex items-center justify-center">
              <MapPin className="w-12 h-12 text-muted-foreground" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 rounded-xl shadow-lg">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Họ và tên
                </label>
                <Input 
                  placeholder="Nhập họ và tên của bạn"
                  className="border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input 
                  type="email"
                  placeholder="email@example.com"
                  className="border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Số điện thoại
                </label>
                <Input 
                  type="tel"
                  placeholder="0901 234 567"
                  className="border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Lời nhắn
                </label>
                <Textarea 
                  placeholder="Để lại lời nhắn cho chúng tôi..."
                  className="min-h-32 border-border resize-none"
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Gửi tin nhắn
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
