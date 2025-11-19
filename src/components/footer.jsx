export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-600 to-green-400 text-black py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-center text-lg">
        <p className="font-semibold">Elevate Workforce</p>
        <p>+977-61-1234567 / 9876543210</p>
        <p>New Road, Pokhara, Nepal</p>
        <p className="mt-1">
          <a
            href="mailto:contact@elevateworkforce.np"
            className="underline hover:text-green-900"
          >
            contact@elevateworkforce.np
          </a>
        </p>
        <p className="mt-2">
          <a
            href="https://ismt.edu.np/campuses/ismt-college-kathmandu"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-green-900"
          >
            Contact Us
          </a>
        </p>
        <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} Elevate Workforce. All rights reserved.</p>
      </div>
    </footer>
  );
}
