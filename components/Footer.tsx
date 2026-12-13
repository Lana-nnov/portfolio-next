import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}