import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", paddingTop: 96 }}>
      <div className="container">
        <h1 style={{ fontSize: 48, marginBottom: 8 }}>404</h1>
        <p style={{ color: "var(--muted)", fontSize: 18 }}>
          Aradığınız sayfa bulunamadı.
        </p>
        <p>
          <Link href="/" className="btn btn-primary">
            Ana Sayfa
          </Link>
        </p>
      </div>
    </section>
  );
}
