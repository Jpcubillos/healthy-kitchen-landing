export function Footer() {
  return (
    <footer className="py-8 px-4 bg-foreground text-primary-foreground text-center">
      <p className="font-serif text-lg mb-1">Healthy Kitchen Series</p>
      <p className="font-sans text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Healthy Kitchen Series · Todos los derechos reservados
      </p>
    </footer>
  );
}
