export const products = [
  { id: 1, name: "Cold Brew No. 9", price: 12.00, cat: "coffee", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800", note: "18hr extraction, notes of dark chocolate and plum." },
  { id: 2, name: "Gold Dust Flat White", price: 8.50, cat: "coffee", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800", note: "Single-origin Ethiopia, micro-foam silk finish." },
  { id: 3, name: "Ceremonial Matcha", price: 14.00, cat: "specialty", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800", note: "Whisked to order. Kyoto Grade-A." },
  { id: 4, name: "Truffle Honey Croissant", price: 9.00, cat: "treats", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800", note: "24-layer fermented French butter dough." },
  { id: 5, name: "Charcoal Latte", price: 9.50, cat: "specialty", img: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=800", note: "Activated carbon & vanilla bean." },
  { id: 6, name: "Yuzu Cheesecake", price: 11.00, cat: "treats", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800", note: "Japanese citrus infused velvet cream." },
  { id: 7, name: "Russian Salad", price: 13.50, cat: "specialty", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800", note: "Hearty & herbaceous — beetroot, potato, and dill vinaigrette." },
  { id: 8, name: "Famous Sweet", price: 10.00, cat: "treats", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800", note: "Honey & fig baklava style, pistachio brittle." },
  { id: 9, name: "Salted Caramel Brownie", price: 8.50, cat: "treats", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800", note: "Fudgy, with Maldon sea salt." },
  { id: 10, name: "Earl Grey Lavender Cake", price: 12.00, cat: "treats", img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800", note: "Floral & aromatic, with buttercream." }
]

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "SC",
    tier: "Platinum",
    bookings: 24,
    spent: 2850,
    rating: 5,
    text: "The Platinum membership has completely transformed my coffee experience.",
    date: "2024-03-15"
  },
  {
    id: 2,
    name: "James Rodriguez",
    avatar: "JR",
    tier: "Gold",
    bookings: 15,
    spent: 1250,
    rating: 5,
    text: "As a Gold member, I love being able to book the mezzanine for my team.",
    date: "2024-03-10"
  },
  {
    id: 3,
    name: "Emily Watson",
    avatar: "EW",
    tier: "Platinum",
    bookings: 32,
    spent: 4200,
    rating: 5,
    text: "The priority access is incredible. I've never been turned away.",
    date: "2024-03-05"
  }
]

export const chartData = {
  monthly: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    bookings: [45, 52, 68, 74, 89, 102, 118, 135, 142, 158, 175, 198],
    revenue: [5400, 6240, 8160, 8880, 10680, 12240, 14160, 16200, 17040, 18960, 21000, 23760]
  },
  yearly: {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    bookings: [450, 680, 890, 1250, 1850, 2450],
    revenue: [54000, 81600, 106800, 150000, 222000, 294000]
  }
}