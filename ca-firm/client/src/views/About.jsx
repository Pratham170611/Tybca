export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-3xl font-bold">About the Firm</h1>
      <p className="text-gray-700">SVKB AND ASSOCIATES is a professional Chartered Accountancy firm offering Audit, Taxation, GST, and Advisory services.</p>
      <div>
        <h2 className="text-xl font-semibold mb-2">Our Team</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>CA 1 – Partner</li>
          <li>CA 2 – Partner</li>
        </ul>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Location</h2>
        <iframe
          title="Google Map"
          className="w-full h-72 border"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1161009541!2d72.74110077906956!3d19.08219783951566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v0000000000000"
        ></iframe>
      </div>
    </div>
  );
}


