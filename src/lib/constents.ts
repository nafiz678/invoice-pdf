import type { Item } from "@/components/shadcn-studio/blocks/datatable-transaction";

export interface OrderRow {
  id: string;
  coupon: string | null;
  createdAt: string;
  orderStatus:
    | "PENDING"
    | "PROCESSING"
    | "PACKAGING"
    | "SHIPPED"
    | "DELIVERED"
    | "CANCELLED";
  paymentTotal: number;
  discountedPrice: number;
  updatedAt: string;
  paymentMethod: string;
  user: { name: string; email: string };
  product: {
    title: string;
    price: number;
    thumbnail: string | null;
    quantity: number;
  }[];
}

export const MOCK_ORDERS: OrderRow[] = [
  {
    id: "a12f9c01-3d2b-4c6d-9a32-92c1e5abf101",
    coupon: "NEWYEAR10",
    createdAt: "2025-01-10T12:45:30.000Z",
    updatedAt: "2025-01-10T12:45:30.000Z",
    orderStatus: "PENDING",
    paymentTotal: 2000,
    discountedPrice: 1800,
    paymentMethod: "COD",
    user: { name: "Rafid Hasan", email: "rafid@example.com" },
    product: [
      {
        title: "Men's Classic Denim Jacket",
        price: 1000,
        thumbnail: "https://picsum.photos/seed/denimjacket/300",
        quantity: 2,
      },
    ],
  },

  {
    id: "c48e92d3-88a9-42c5-a20e-52fa912bc200",
    coupon: null,
    createdAt: "2025-01-12T09:12:10.000Z",
    updatedAt: "2025-01-13T14:22:40.000Z",
    orderStatus: "PROCESSING",
    paymentTotal: 2600,
    discountedPrice: 2600,
    paymentMethod: "BKASH",
    user: { name: "MD Nafizul Iqram", email: "nafizul@example.com" },
    product: [
      {
        title: "Premium Cotton T-Shirt",
        price: 1600,
        thumbnail: "https://picsum.photos/seed/cottontshirt/300",
        quantity: 1,
      },
      {
        title: "Stylish Sunglasses",
        price: 1000,
        thumbnail: "https://picsum.photos/seed/sunglasses/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "d28a22dc-91a4-48df-bf90-82eab3bd2211",
    coupon: "FLASH20",
    createdAt: "2025-01-13T18:25:50.000Z",
    updatedAt: "2025-01-14T10:00:10.000Z",
    orderStatus: "PACKAGING",
    paymentTotal: 5400,
    discountedPrice: 4320,
    paymentMethod: "BKASH",
    user: { name: "Sadia Chowdhury", email: "sadia@example.com" },
    product: [
      {
        title: "Women's Winter Puffer Jacket",
        price: 3400,
        thumbnail: "https://picsum.photos/seed/pufferjacket/300",
        quantity: 1,
      },
      {
        title: "Ladies Warm Scarf",
        price: 2000,
        thumbnail: "https://picsum.photos/seed/warmscarf/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "f92b1e76-212a-4a37-92fa-72bcfaeaa400",
    coupon: null,
    createdAt: "2025-01-14T11:55:00.000Z",
    updatedAt: "2025-01-15T08:34:30.000Z",
    orderStatus: "SHIPPED",
    paymentTotal: 7500,
    discountedPrice: 7500,
    paymentMethod: "COD",
    user: { name: "Arif Rahman", email: "arif@example.com" },
    product: [
      {
        title: "Leather Bomber Jacket",
        price: 5500,
        thumbnail: "https://picsum.photos/seed/bomberjacket/300",
        quantity: 1,
      },
      {
        title: "Casual Leather Belt",
        price: 2000,
        thumbnail: "https://picsum.photos/seed/leatherbelt/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "e11c672f-5181-4b04-9e56-ae7f9003a588",
    coupon: "SAVE50",
    createdAt: "2025-01-15T15:20:10.000Z",
    updatedAt: "2025-01-16T10:40:00.000Z",
    orderStatus: "DELIVERED",
    paymentTotal: 1800,
    discountedPrice: 1750,
    paymentMethod: "BKASH",
    user: { name: "Tanvir Ahmed", email: "tanvir@example.com" },
    product: [
      {
        title: "Unisex Baseball Cap",
        price: 1000,
        thumbnail: "https://picsum.photos/seed/baseballcap/300",
        quantity: 1,
      },
      {
        title: "Casual Wristband",
        price: 800,
        thumbnail: "https://picsum.photos/seed/wristband/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "ab992d7c-7fc3-4f9f-b92f-c4c5232bb999",
    coupon: null,
    createdAt: "2025-01-15T19:22:10.000Z",
    updatedAt: "2025-01-16T11:00:00.000Z",
    orderStatus: "CANCELLED",
    paymentTotal: 2500,
    discountedPrice: 2500,
    paymentMethod: "COD",
    user: { name: "Mahmud Hossain", email: "mahmud@example.com" },
    product: [
      {
        title: "Gaming Hoodie",
        price: 2500,
        thumbnail: "https://picsum.photos/seed/gaminghoodie/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "1f23df92-8ac2-4d21-b998-aaa1112bf001",
    coupon: "WINTER15",
    createdAt: "2025-01-17T10:20:15.000Z",
    updatedAt: "2025-01-17T10:20:15.000Z",
    orderStatus: "PENDING",
    paymentTotal: 4500,
    discountedPrice: 3825,
    paymentMethod: "BKASH",
    user: { name: "Farhan Islam", email: "farhan@example.com" },
    product: [
      {
        title: "Men's Woolen Hoodie",
        price: 2500,
        thumbnail: "https://picsum.photos/seed/woolhoodie/300",
        quantity: 1,
      },
      {
        title: "Winter Beanie Cap",
        price: 2000,
        thumbnail: "https://picsum.photos/seed/beaniecap/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "2bd498a1-1123-4ee7-9012-99dfb88cd002",
    coupon: null,
    createdAt: "2025-01-18T08:50:05.000Z",
    updatedAt: "2025-01-18T09:30:15.000Z",
    orderStatus: "PROCESSING",
    paymentTotal: 3500,
    discountedPrice: 3500,
    paymentMethod: "COD",
    user: { name: "Sajib Ahmed", email: "sajib@example.com" },
    product: [
      {
        title: "Women’s Casual T-Shirt",
        price: 1500,
        thumbnail: "https://picsum.photos/seed/womentshirt/300",
        quantity: 1,
      },
      {
        title: "Women’s Classic Handbag",
        price: 2000,
        thumbnail: "https://picsum.photos/seed/womenhandbag/300",
        quantity: 1,
      },
    ],
  },

  {
    id: "3ef11abc-23dd-443d-91af-a1a1fbbcd003",
    coupon: "FREESHIP",
    createdAt: "2025-01-18T11:10:40.000Z",
    updatedAt: "2025-01-18T11:10:40.000Z",
    orderStatus: "PACKAGING",
    paymentTotal: 4500,
    discountedPrice: 4500,
    paymentMethod: "BKASH",
    user: { name: "Samiya Aktar", email: "samiya@example.com" },
    product: [
      {
        title: "Women’s Long Coat",
        price: 2000,
        thumbnail: "https://picsum.photos/seed/womencoat/300",
        quantity: 1,
      },
      {
        title: "Stylish Ladies Purse",
        price: 2500,
        thumbnail: "https://picsum.photos/seed/ladiespurse/300",
        quantity: 1,
      },
    ],
  },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "amount_high", label: "Highest Amount" },
  { value: "amount_low", label: "Lowest Amount" },
];

export const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "PROCESSING", label: "Processing" },
  { value: "PACKAGING", label: "Packaging" },
  { value: "SHIPPED", label: "Shipped" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "CANCELLED", label: "Cancelled" },
];

// Transaction table data
export const transactionData: Item[] = [
  {
    id: "1",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
    avatarFallback: "JA",
    name: "Jack Alfredo",
    amount: 316.0,
    status: "paid",
    email: "jack@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "2",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
    avatarFallback: "MG",
    name: "Maria Gonzalez",
    amount: 253.4,
    status: "pending",
    email: "maria.g@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "3",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    avatarFallback: "JD",
    name: "John Doe",
    amount: 852.0,
    status: "paid",
    email: "john.doe@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "4",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png",
    avatarFallback: "EC",
    name: "Emily Carter",
    amount: 889.0,
    status: "pending",
    email: "emily.carter@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "5",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    avatarFallback: "DL",
    name: "David Lee",
    amount: 723.16,
    status: "paid",
    email: "david.lee@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "6",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
    avatarFallback: "SP",
    name: "Sophia Patel",
    amount: 612.0,
    status: "failed",
    email: "sophia.patel@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "7",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png",
    avatarFallback: "RW",
    name: "Robert Wilson",
    amount: 445.25,
    status: "paid",
    email: "robert.wilson@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "8",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-8.png",
    avatarFallback: "LM",
    name: "Lisa Martinez",
    amount: 297.8,
    status: "processing",
    email: "lisa.martinez@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "9",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-9.png",
    avatarFallback: "MT",
    name: "Michael Thompson",
    amount: 756.9,
    status: "paid",
    email: "michael.thompson@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "10",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-10.png",
    avatarFallback: "AJ",
    name: "Amanda Johnson",
    amount: 189.5,
    status: "pending",
    email: "amanda.johnson@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "11",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-11.png",
    avatarFallback: "KB",
    name: "Kevin Brown",
    amount: 1024.75,
    status: "paid",
    email: "kevin.brown@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "12",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-12.png",
    avatarFallback: "SD",
    name: "Sarah Davis",
    amount: 367.2,
    status: "failed",
    email: "sarah.davis@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "13",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-13.png",
    avatarFallback: "CG",
    name: "Christopher Garcia",
    amount: 598.45,
    status: "processing",
    email: "christopher.garcia@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "14",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-14.png",
    avatarFallback: "JR",
    name: "Jennifer Rodriguez",
    amount: 821.3,
    status: "paid",
    email: "jennifer.rodriguez@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "15",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-15.png",
    avatarFallback: "DM",
    name: "Daniel Miller",
    amount: 156.75,
    status: "pending",
    email: "daniel.miller@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "16",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png",
    avatarFallback: "NW",
    name: "Nicole White",
    amount: 934.1,
    status: "paid",
    email: "nicole.white@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "17",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-17.png",
    avatarFallback: "AL",
    name: "Anthony Lopez",
    amount: 412.85,
    status: "failed",
    email: "anthony.lopez@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "18",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-18.png",
    avatarFallback: "MH",
    name: "Michelle Harris",
    amount: 675.5,
    status: "processing",
    email: "michelle.harris@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "19",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-19.png",
    avatarFallback: "JC",
    name: "James Clark",
    amount: 289.95,
    status: "paid",
    email: "james.clark@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "20",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-20.png",
    avatarFallback: "RL",
    name: "Rachel Lewis",
    amount: 1156.25,
    status: "pending",
    email: "rachel.lewis@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "21",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-21.png",
    avatarFallback: "TY",
    name: "Thomas Young",
    amount: 543.6,
    status: "paid",
    email: "thomas.young@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "22",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-22.png",
    avatarFallback: "SB",
    name: "Stephanie Brown",
    amount: 789.3,
    status: "processing",
    email: "stephanie.brown@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "23",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-23.png",
    avatarFallback: "BM",
    name: "Brandon Moore",
    amount: 425.75,
    status: "failed",
    email: "brandon.moore@shadcnstudio.com",
    paidBy: "visa",
  },
  {
    id: "24",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-24.png",
    avatarFallback: "KT",
    name: "Kelly Taylor",
    amount: 1203.5,
    status: "paid",
    email: "kelly.taylor@shadcnstudio.com",
    paidBy: "mastercard",
  },
  {
    id: "25",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-25.png",
    avatarFallback: "MA",
    name: "Mark Anderson",
    amount: 356.2,
    status: "pending",
    email: "mark.anderson@shadcnstudio.com",
    paidBy: "visa",
  },
];
