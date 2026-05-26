export type SubArticle = {
  id: string;
  title: string;
};

export type ProjectType = {
  id: number;
  title: string;
  image: string;
  views: number;
  likes: number;
  description: string;
  content: string;
  subArticles: SubArticle[];
};

export const projectData: ProjectType[] = [
  {
    id: 1,
    title: "E Learning Example School",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    views: 20,
    likes: 10,
    description:
      "Platform pembelajaran digital untuk siswa dan guru dengan fitur materi tugas dan ujian online interaktif",
    content:
      "Ini adalah konten utama project yang menjelaskan detail implementasi sistem pembelajaran digital secara lengkap dan terstruktur.",
    subArticles: [
      { id: "konsep", title: "Konsep Sistem" },
      { id: "analisis", title: "Analisis Sistem" },
      { id: "desain", title: "Desain Sistem" }
    ]
  },
  {
    id: 2,
    title: "Portfolio Website",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    views: 30,
    likes: 15,
    description:
      "Website portfolio modern dengan animasi interaktif menampilkan project skill pengalaman dan kontak profesional",
    content:
      "Penjelasan lengkap mengenai pembuatan website portfolio modern menggunakan teknologi terbaru dan desain interaktif.",
    subArticles: [
      { id: "ui", title: "User Interface" },
      { id: "ux", title: "User Experience" },
      { id: "deploy", title: "Deployment" }
    ]
  },
  {
    id: 3,
    title: "Dashboard Admin",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    views: 25,
    likes: 12,
    description:
      "Dashboard admin dengan role management statistik realtime dan kontrol data menggunakan chart interaktif modern",
    content:
      "Dashboard admin untuk pengelolaan data dan monitoring sistem dengan fitur statistik realtime.",
    subArticles: [
      { id: "auth", title: "Authentication" },
      { id: "role", title: "Role Management" },
      { id: "chart", title: "Data Visualization" }
    ]
  },
  {
    id: 4,
    title: "Realtime Chat Application",
    image: "https://images.unsplash.com/photo-1526378722484-cc5c5109b7b5",
    views: 40,
    likes: 22,
    description:
      "Aplikasi chat realtime menggunakan websocket dengan fitur kirim pesan grup notifikasi dan status online user",
    content:
      "Aplikasi komunikasi realtime berbasis websocket dengan performa tinggi dan user experience optimal.",
    subArticles: [
      { id: "socket", title: "Websocket" },
      { id: "message", title: "Messaging System" },
      { id: "notification", title: "Notification" }
    ]
  },
  {
    id: 5,
    title: "E Commerce Platform",
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754",
    views: 35,
    likes: 18,
    description:
      "Platform toko online lengkap dengan fitur cart checkout payment gateway dan manajemen produk admin",
    content:
      "Platform e commerce lengkap dengan sistem pembayaran dan manajemen produk.",
    subArticles: [
      { id: "product", title: "Product Management" },
      { id: "payment", title: "Payment Gateway" },
      { id: "order", title: "Order System" }
    ]
  },
  {
    id: 6,
    title: "Company Profile Website",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    views: 28,
    likes: 14,
    description:
      "Website company profile profesional menampilkan informasi perusahaan layanan portfolio dan kontak bisnis modern",
    content:
      "Website company profile untuk meningkatkan branding dan informasi bisnis.",
    subArticles: [
      { id: "about", title: "About Company" },
      { id: "service", title: "Services" },
      { id: "contact", title: "Contact" }
    ]
  }
];