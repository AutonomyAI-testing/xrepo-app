// The header's own link-style button: not the design system's Button.
function Button({ label }: { label: string }) {
  return <a className="header-link">{label}</a>;
}

export function Header() {
  return (
    <header>
      <Button label="Docs" />
    </header>
  );
}
