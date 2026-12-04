import { Button as UIButton } from "@fei-fixture/ui";
import { DeleteAccountDialog } from "../components/DeleteAccountDialog";

export function SettingsPage() {
  return (
    <main>
      <UIButton variant="secondary">Save settings</UIButton>
      <DeleteAccountDialog onConfirm={() => {}} onCancel={() => {}} />
    </main>
  );
}
