export default function Footer() {
  return (
    <footer className="bg-footer-bg text-white">
      <div className="container mx-auto py-8 px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">Wood Depot</h3>
            <p className="noto-sans-sinhala text-gray-300">
              අංක 123, ප්‍රධාන පාර, කොළඹ 07.
            </p>
            <p className="text-gray-300">No. 123, Main Street, Colombo 07.</p>
            <a
              className="inline-flex items-center gap-2 mt-2 text-primary hover:text-primary/80 transition-colors"
              href="https://maps.google.com/?q=123+Main+Street,Colombo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="bi bi-geo-alt-fill"
                fill="currentColor"
                height="16"
                viewBox="0 0 16 16"
                width="16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"></path>
              </svg>
              <span>View on Google Maps</span>
            </a>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">Contact Us</h3>
            <p className="text-gray-300">
              <span className="font-medium">Phone:</span> +94 123 456 789
            </p>
            <p className="noto-sans-sinhala text-gray-300 mt-1">
              <span className="font-medium">දුරකථන:</span> +94 123 456 789
            </p>
            <p className="text-gray-300 mt-1">
              <span className="font-medium">Email:</span> info@wooddepot.lk
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">Follow Us</h3>
            <div className="flex items-center gap-4">
              <a
                className="text-white hover:text-primary transition-colors"
                href="#"
              >
                {/* Facebook SVG */}
                <svg
                  fill="currentColor"
                  height="24"
                  viewBox="0 0 16 16"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0 0 3.603 0 8.049c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"></path>
                </svg>
              </a>
              <a
                className="text-white hover:text-primary transition-colors"
                href="#"
              >
                {/* WhatsApp SVG */}
                <svg
                  fill="currentColor"
                  height="24"
                  viewBox="0 0 16 16"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 border-t border-primary/30 pt-4 text-center text-gray-400 text-sm">
          <p>© 2025 Wood Depot. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
