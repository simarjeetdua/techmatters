import { OrderPage } from "@/components/orders/order-page";
import { paid } from "../sample";

/** A paid order with sample data. Development only. */
export default function PaidOrderPreview() {
  return <OrderPage payment={null} order={paid} />;
}
