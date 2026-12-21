export type Role = "user" | "operator" | "admin";

export type Crop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
};

export type FarmRating = { average: number; count: number };
export type Review = { _id: string; buyer: string; batchTitle: string; rating: number; review?: string; reviewedAt: string };

export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";
export type Batch = {
  _id: string;
  cropId?: string;
  cropName: string;
  category: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
  farmRating?: FarmRating;
};
export type BatchWithReviews = Batch & { reviews: Review[] };
export type BatchPage = { batches: Batch[]; total: number; page: number; totalPages: number };

export type OrderStatus = "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled";
export type Order = {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: "unpaid" | "paid" | "refund_pending";
  tranId: string;
  rating?: number;
  review?: string;
  createdAt: string;
};

export type PaymentMethod = "stripe" | "sslcommerz";

export type Payment = {
  _id: string;
  tranId: string;
  amount: number;
  status: "VALID" | "FAILED" | "CANCELLED";
  cardType?: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  createdAt: string;
};

export type Account = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: Role;
  district?: string;
  farmName?: string;
  isVerified: boolean;
  createdAt: string;
};
