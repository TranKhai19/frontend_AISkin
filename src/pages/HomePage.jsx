export default function HomePage() {
  return (
    <>
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: TEXT CONTENT */}
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              Personalized skincare powered by{" "}
              <span className="text-sky-500">AI skin</span>{" "}
              <span className="text-gray-900">analysis</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
              With AI-powered skin analysis and personalized care plans from
              experts, we help your skin improve every day. Our solution not
              only analyzes but also guides you with tailored recommendations
              for healthier, radiant skin.
            </p>

            <div className="flex items-center gap-4 mt-8">
              {/* Upload button */}
              <button
                type="button"
                className="inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full shadow-lg transition-all duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Upload
              </button>

              <span className="text-gray-500 text-sm">
                Upload your skin photo to check your skin condition
              </span>
            </div>
          </div>

          {/* RIGHT: IMAGE + FLOATING ELEMENTS */}
          <div className="relative flex items-center justify-center mt-10 lg:mt-0">
            {/* Gradient Circle Background */}
            <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-b from-[#00A4F4] to-[#C2EBFF] -z-10" />

            {/* Main Image (nằm trong vòng tròn) */}
            <div className="relative z-10">
              <img
                src="/img/titlehome.png" // ảnh nhân vật
                alt="AI Skin Model"
                className="w-[400px] sm:w-[440px] lg:w-[480px] object-cover rounded-full"
              />
            </div>

            {/* Floating cards */}
            {/* Easy Appointment Booking */}
            <div className="absolute -left-8 sm:left-0 top-[45%] bg-white rounded-full shadow-lg px-5 py-2 flex items-center gap-2 animate-float-slow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-sky-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2 5a2 2 0 012-2h2a2 2 0 012 2v1H6a2 2 0 00-2 2v5H4a2 2 0 01-2-2V5z" />
              </svg>
              <span className="text-sm font-medium text-sky-600 whitespace-nowrap">
                Easy Appointment Booking
              </span>
            </div>

            {/* Happy Customers Card */}
            <div
              className="absolute right-0 bg-white rounded-xl p-4 shadow-lg flex items-center gap-3 w-64 animate-float z-30"
              style={{ top: "calc(15% + 100px)" }}
            >
              <div className="flex -space-x-2">
                <img
                  src="/img/logo.png"
                  alt="avatar1"
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
                <img
                  src="/img/logo.png"
                  alt="avatar2"
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
                <img
                  src="/img/logo.png"
                  alt="avatar3"
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              </div>
              <div>
                <div className="text-sm font-semibold text-sky-600">
                  2400+ Happy Customers
                </div>
                <div className="text-xs text-gray-500">
                  ★★★★★ <span className="text-gray-400">(4.7 Stars)</span>
                </div>
              </div>
            </div>

            {/* Bottom Quote */}
            <div className="absolute -right-6 bottom-[-35px] bg-white rounded-2xl shadow-md p-4 w-80 animate-float-slower z-20">
              <div className="flex gap-3 items-start">
                <div className="text-sky-500 text-3xl leading-none">“</div>
                <p className="text-gray-600 text-sm leading-snug">
                  Advanced skin scanning technology that accurately detects your
                  current skin condition.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Custom animations */}
        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }
          .animate-float {
            animation: float 5s ease-in-out infinite;
          }
          .animate-float-slow {
            animation: float 6s ease-in-out infinite;
          }
          .animate-float-slower {
            animation: float 7s ease-in-out infinite;
          }
        `}</style>
      </section>
      {/* Gallery + Stats Section */}
      <section className="container mx-auto px-6 py-12 relative">
        {/* Decorative Curve Line Above Heading */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-64 opacity-30">
          <svg viewBox="0 0 200 20" className="w-full h-5 text-sky-300">
            <path
              d="M0 10 Q50 0 100 10 T200 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
          </svg>
        </div>

        {/* Heading */}
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-gray-900 leading-none">
            <span className="text-sky-500">AISkin</span>
            <span className="inline-flex items-center mx-2">
              <span className="text-sky-400 text-xl mr-1">♦</span>
              <span className="text-3xl">—</span>
              <span className="text-sky-400 text-xl ml-1">♦</span>
            </span>
            trusted by
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
            millions worldwide
          </p>
        </div>

        {/* Gallery and Description Container */}
        <div className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl">
          {/* Image Collage - Assuming single collage image; replace with grid if individual images available */}
          <img
            src="/img/multiface.png"
            alt="Thousands of before-and-after photos with AISkin shared by users"
            className="w-full h-auto block"
          />

          {/* Description Overlay on Right with Waves on Left */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/95 backdrop-blur-sm flex items-center justify-center p-8 lg:p-12">
            {/* Wave Decorations on Left of Text Area */}
            <div className="absolute left-0 top-1/4 w-16 h-32 opacity-20 pointer-events-none">
              <svg viewBox="0 0 50 100" className="w-full h-full text-sky-300">
                <path
                  d="M0 100 Q12 70 25 100 T50 100 V100 H0 Z"
                  fill="currentColor"
                />
                <path
                  d="M0 80 Q12 60 25 80 T50 80 V80 H0 Z"
                  fill="currentColor"
                  opacity="0.5"
                />
              </svg>
            </div>

            {/* Text Content */}
            <div className="text-center lg:text-left text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed max-w-md relative z-10">
              <p className="leading-relaxed">
                Thousands of before-and-after photos with{" "}
                <span className="text-sky-500 font-semibold">AISkin</span> have
                been shared by users, proving visible improvements day by day.
                Each story is a positive journey of transformation— from
                troubled skin to radiant confidence.
              </p>
            </div>
          </div>
        </div>

        {/* Stats + Search Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-white shadow-lg rounded-3xl px-10 py-8">
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">250K+</div>
              <div className="text-gray-500 text-sm mt-1">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">100%</div>
              <div className="text-gray-500 text-sm mt-1">
                Natural Ingredients
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">50M+</div>
              <div className="text-gray-500 text-sm mt-1">
                Products Has Sold
              </div>
            </div>
          </div>

          {/* Search Bar and Button */}
          <div className="flex items-center w-full lg:w-auto gap-3">
            <input
              type="text"
              placeholder="Search your Skincare, Bundle Pack, etc"
              className="flex-1 border border-gray-300 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 text-sm placeholder-gray-500 min-w-[200px]"
            />
            <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full font-semibold shadow-md transition-colors duration-200 whitespace-nowrap text-sm">
              Discover All
            </button>
          </div>
        </div>
      </section>
      {/* AI Skin Check Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex justify-center">
          <img
            src="/img/skincheck.png"
            alt="Check your Skin with AI"
            className="rounded-3xl w-full max-w-[1400px] object-contain scale-105 transition-transform"
          />
        </div>
      </section>

      {/* About Us / Booking Promo Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between gap-20 px-8 lg:px-40 py-20 bg-white text-gray-900 max-w-[1600px] mx-auto">
        {/* LEFT SIDE */}
        <div className="flex flex-col flex-1 items-start max-w-lg">
          <div
            className="w-[340px] h-[190px] bg-cover bg-center mb-6"
            style={{
              backgroundImage:
                "url('/img/female-doctor-diagnosing-melanoma-body-female-patient.jpg')",
              borderRadius: "20px 500px 20px 20px",
            }}
          ></div>

          <div>
            <h2 className="text-2xl font-semibold leading-snug mb-3">
              Trusted Experts, <br /> Personalized Care
            </h2>
            <p className="text-[15px] leading-relaxed mb-4">
              AISkin is more than booking – it’s your trusted companion for the
              right skincare journey, from consultation to results.
            </p>

            <ul className="space-y-2 text-[15px]">
              <li className="relative pl-6 before:content-['✔'] before:absolute before:left-0 before:text-sky-500">
                Easy and fast booking in just a few steps.
              </li>
              <li className="relative pl-6 before:content-['✔'] before:absolute before:left-0 before:text-sky-500">
                Top dermatology experts with years of experience.
              </li>
              <li className="relative pl-6 before:content-['✔'] before:absolute before:left-0 before:text-sky-500">
                Dedicated support team always ready to assist you.
              </li>
            </ul>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div
          className="flex-1 w-[420px] h-[420px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/img/beautician-woman-clinic-consults-client.jpg')",
            borderRadius: "500px 500px 40px 40px",
          }}
        ></div>

        {/* RIGHT SIDE */}
        <div className="flex-1 max-w-xl">
          <h1 className="text-5xl font-semibold leading-tight mb-6">
            Book Your Personalized <br /> Skincare Journey
          </h1>
          <p className="text-gray-700 text-[16px] leading-relaxed mb-8">
            AISkin connects you with top dermatologists, beauty clinics, and
            trusted skincare experts. Through our smart booking system, you can
            easily choose the right specialist, schedule consultations, and
            receive a personalized skincare journey. From AI-powered skin
            analysis to expert-guided treatment plans, AISkin ensures your path
            to healthier, radiant skin is safe, scientific, and effective—day by
            day.
          </p>
          <button className="px-8 py-3 bg-sky-500 text-white text-lg font-semibold rounded-2xl shadow-md hover:bg-sky-600 transition-all">
            Book Now
          </button>
        </div>
      </section>

      {/* Product Section */}
      <section className="w-full bg-[#F4FAFF] py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Phần tiêu đề */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 leading-tight">
                Discover Skin Concerns <br /> at Any Age
              </h2>
            </div>
            <p className="text-gray-600 max-w-xl text-lg leading-relaxed">
              Our AI-powered analysis identifies key skin concerns—such as acne,
              dryness, pigmentation, and wrinkles—so you can receive
              personalized care at any age.
            </p>
          </div>

          {/* Phần ảnh */}
          <div className="flex justify-center">
            <img
              src="/img/skin-concerns.png"
              alt="Discover Skin Concerns"
              className="w-full rounded-[40px] shadow-xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative flex flex-col lg:flex-row items-center justify-between gap-16 px-8 lg:px-32 py-24 bg-white text-black overflow-hidden">
        {/* LEFT SIDE */}
        <div className="flex flex-col flex-1 z-10">
          {/* Title */}
          <h2 className="text-5xl font-semibold leading-tight mb-6">
            <span className="text-yellow-400">✨</span> Trusted by Thousands of{" "}
            <br />
            Skincare Enthusiasts
          </h2>

          {/* Description */}
          <ul className="space-y-3 text-black text-[16px] leading-relaxed mb-10">
            <li>
              • Thousands of people have already chosen AISkin to understand
              their skin better and achieve healthier, more radiant results.
            </li>
            <li>
              • With personalized guidance and expert-backed solutions, our
              community continues to grow every day—proving that better skin is
              possible for everyone.
            </li>
          </ul>

          {/* Subsection - Join Community */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div
              className="w-[160px] h-[160px] bg-cover bg-center rounded-tl-[160px] rounded-tr-[20px] rounded-br-[20px] rounded-bl-[20px]"
              style={{
                backgroundImage: "url('/img/women-spa-talking.jpg')",
              }}
            ></div>

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Join Our Community!
              </h3>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-4 max-w-md">
                Be part of a growing community where skincare lovers connect,
                share experiences, and get expert tips. Join us today to start
                your journey to healthier, glowing skin!
              </p>

              {/* Social Icons */}
              <div className="flex space-x-4 text-gray-400 text-xl">
                <i className="fab fa-google"></i>
                <i className="fab fa-facebook"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-linkedin"></i>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex-1">
          {/* Background Image */}
          <div
            className="w-[454px] h-[371px] lg:w-[720px] lg:h-[480px] bg-cover bg-center ml-auto"
            style={{
              backgroundImage: "url('/img/women-group-meeting.jpg')",
              borderRadius: "500px 20px 20px 20px",
            }}
          ></div>

          {/* Testimonial Card */}
          <div className="absolute bottom-[-30px] left-[10%] bg-white text-gray-900 p-6 rounded-3xl shadow-2xl max-w-[400px]">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="/img/avatar.jpg"
                alt="Rica Ardana"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold">Rica Ardana</h4>
                <p className="text-gray-500 text-sm">Client for 2 years</p>
              </div>
            </div>

            <div className="flex items-center text-yellow-400 mb-2">
              <span className="text-lg">★★★★★</span>
              <p className="text-gray-600 text-sm ml-2">5 (Happy)</p>
            </div>

            <p className="text-gray-700 text-[15px] leading-relaxed">
              “AISkin completely changed my skincare routine. I finally
              understand my skin and see real improvements every day.”
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact Form */}
          <form
            className="bg-white rounded-2xl p-6 shadow-lg"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                placeholder="Insert Your E-mail"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />

              <label className="block text-sm font-medium text-gray-700">
                Product
              </label>
              <select
                name="product"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
              >
                <option>Select Product</option>
                <option>Skin Analysis</option>
                <option>Bundle Pack</option>
                <option>Consultation</option>
              </select>

              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                name="message"
                rows={6}
                placeholder="Insert a Message"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />

              <button
                type="submit"
                className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-full py-3 font-semibold shadow-md transition-colors"
              >
                Submit
              </button>
            </div>
          </form>

          {/* Right: Info Panel */}
          <div className="pt-4 lg:pt-8">
            <h3 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
              Have Questions? <br />
              We Have Answers!
            </h3>
            <p className="mt-4 text-gray-600 max-w-lg">
              At AISkin, we know that skincare can feel overwhelming. That's why
              our intelligent system is built to give you clear, accurate, and
              instant answers to all your concerns. Whether you're curious about
              your skin type, wondering which treatment works best, or need
              ongoing guidance, our AI-powered platform combines expert
              knowledge with real-time support. With AISkin, you're never left
              guessing—every question brings you closer to healthier, more
              radiant skin.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="bg-sky-100 text-sky-600 rounded-full p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5h2l.4 2M7 13h10l1.6-8H5.4L7 13zM16 21a2 2 0 11-4 0"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold">Call Center</div>
                  <div className="text-gray-500 text-sm">+123-456-7890</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-sky-100 text-sky-600 rounded-full p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M2.003 5.884L10 10.882l7.997-4.998A2 2 0 0016.997 4H3.003a2 2 0 00-1 1.884z" />
                    <path d="M22 8.118l-10 6.25-10-6.25V18a2 2 0 002 2h16a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold">E-mail Address</div>
                  <div className="text-gray-500 text-sm">
                    your_mail@mail.com
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-sky-100 text-sky-600 rounded-full p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zM12 9a2 2 0 110-4 2 2 0 010 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold">
                    Our Company Address
                  </div>
                  <div className="text-gray-500 text-sm">
                    South Tangerang, Indonesia
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-gray-600">
              <p className="font-medium">
                Your skin deserves the best care and at AISkin, we’re here to
                deliver it.
              </p>
              <p className="text-sm mt-2">
                At AISkin, we believe that every skin is unique and deserves
                personalized care. Our advanced AI technology scans, analyzes,
                and understands your skin’s needs with precision, helping you
                choose the right solutions at the right time. More than just a
                tool, AISkin is your trusted partner in achieving healthier,
                clearer, and more radiant skin — because your confidence starts
                with the care you receive.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
