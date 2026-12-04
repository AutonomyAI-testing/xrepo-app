import { Button, Card } from "@fei-fixture/ui";

export function DeleteAccountDialog({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <Card title="Delete your account?" onDismiss={onCancel}>
      <p>This cannot be undone.</p>
      <Button variant="danger" onClick={onConfirm}>
        Delete account
      </Button>
    </Card>
  );
}
