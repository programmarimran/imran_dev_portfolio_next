export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted">
        © {new Date().getFullYear()} Md Imran Hasan. All rights reserved.
      </div>
    </footer>
  );
}
