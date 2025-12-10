import { OrderSummary } from "@/components/orders/order-summary";

export default async function page({ params }: { params: { id: string } }) {
  const { id } = await params;
  return <OrderSummary id={id} />;
}
