import { Button } from "@fei-fixture/ui";

export function CheckoutButton({ total, onPay }: { total: number; onPay: () => void }) {
  return <Button onClick={onPay}>Pay ${total.toFixed(2)}</Button>;
}
