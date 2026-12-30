import Link from './Link.jsx';

// Contact block. These are the details in the published build, unchanged.
export default function Contact() {
  return (
    <footer className="pf-contact" id="contact">
      <h2 className="pf-h2">Contact</h2>
      <div className="pf-contact-grid">
        <p>
          <span>WhatsApp</span>
          <bdi>+20 114 390 7349</bdi>
        </p>
        <p>
          <span>Email</span>
          <bdi>ashrafyoussef1119@gmail.com</bdi>
        </p>
        <p>
          <span>Website</span>
          <Link href="https://youssefashraf.pages.dev/">youssefashraf.pages.dev</Link>
        </p>
        <p>
          <span>Behance</span>
          <Link href="https://www.behance.net/youssefashraf179">behance.net/youssefashraf179</Link>
        </p>
        <p>
          <span>Instagram</span>
          <Link href="https://www.instagram.com/soo_goo116">soo_goo116</Link>
        </p>
        <p>
          <span>Location</span>Giza, Egypt
        </p>
      </div>
    </footer>
  );
}
