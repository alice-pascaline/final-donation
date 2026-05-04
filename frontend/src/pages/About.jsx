import { FaHeartbeat, FaHospital, FaUsers, FaAward, FaShieldAlt, FaClock, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCheck, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-red-50 to-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <FaHeartbeat className="text-red-600 text-4xl mr-3" />
              <h1 className="text-5xl font-bold text-gray-900">About LifeLink</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connecting lives through the gift of blood. We're on a mission to make blood donation safe, fast, and accessible to everyone who needs it.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                LifeLink was founded with a simple yet powerful goal: to bridge the critical gap between blood donors and hospitals in need. Every day, countless lives are put at risk due to blood shortages, and we believe no one should have to wait for the gift of life.
              </p>
              <p className="text-gray-600 mb-6">
                Through our innovative platform, we've created a seamless connection that enables hospitals to post urgent blood requests and connect with verified donors in real-time. No more frantic phone calls, no more waiting games - just immediate, life-saving connections.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <FaCheck className="text-red-600 text-xl" />
                  <span className="text-gray-700">Verified hospitals and donors</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaCheck className="text-red-600 text-xl" />
                  <span className="text-gray-700">Real-time blood type matching</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaCheck className="text-red-600 text-xl" />
                  <span className="text-gray-700">Secure and private platform</span>
                </div>
              </div>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Medical team" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Numbers that speak volumes about the lives we've touched together
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-red-600 mb-2">12,480+</div>
              <div className="text-gray-600 font-semibold">Lives Saved</div>
              <div className="text-gray-500 text-sm mt-2">Through timely donations</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-red-600 mb-2">8,200+</div>
              <div className="text-gray-600 font-semibold">Active Donors</div>
              <div className="text-gray-500 text-sm mt-2">Across all blood types</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-red-600 mb-2">320+</div>
              <div className="text-gray-600 font-semibold">Partner Hospitals</div>
              <div className="text-gray-500 text-sm mt-2">In 15+ cities</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-red-600 mb-2">&lt; 5 min</div>
              <div className="text-gray-600 font-semibold">Avg Response Time</div>
              <div className="text-gray-500 text-sm mt-2">For emergency requests</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaHeartbeat className="text-red-600 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Save Lives</h3>
              <p className="text-gray-600">
                Every decision we make is centered around one goal: saving lives. We prioritize urgent needs and ensure rapid response times.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaShieldAlt className="text-red-600 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trust & Safety</h3>
              <p className="text-gray-600">
                We verify every hospital and donor, ensuring a safe and secure environment for blood donation and medical care.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaClock className="text-red-600 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Speed & Efficiency</h3>
              <p className="text-gray-600">
                In medical emergencies, every second counts. Our platform is designed for maximum speed and minimum friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals committed to transforming blood donation
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-red-600 text-4xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dr. Sarah Johnson</h3>
              <p className="text-red-600 font-semibold mb-2">CEO & Founder</p>
              <p className="text-gray-600 text-sm">
                Former ER physician with 15+ years of experience in emergency medicine and healthcare innovation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-red-600 text-4xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Michael Chen</h3>
              <p className="text-red-600 font-semibold mb-2">CTO</p>
              <p className="text-gray-600 text-sm">
                Tech visionary specializing in healthcare IT solutions and real-time systems architecture.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-red-600 text-4xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Emily Rodriguez</h3>
              <p className="text-red-600 font-semibold mb-2">Head of Operations</p>
              <p className="text-gray-600 text-sm">
                Healthcare operations expert with a passion for improving patient care through technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What People Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real stories from our community
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <FaQuoteLeft className="text-red-600 text-2xl mb-4" />
              <p className="text-gray-700 mb-4 italic">
                "LifeLink transformed how we handle blood shortages. What used to take hours of phone calls now happens in minutes. The platform has saved countless lives in our community."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <FaHospital className="text-red-600" />
                </div>
                <div>
                  <div className="font-semibold">Dr. James Williams</div>
                  <div className="text-sm text-gray-600">Medical Director, City General Hospital</div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <FaQuoteLeft className="text-red-600 text-2xl mb-4" />
              <p className="text-gray-700 mb-4 italic">
                "As a regular donor, I love knowing exactly when my blood type is needed. The notifications are instant, and the process is so smooth. It feels good to make a real difference."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <FaHeartbeat className="text-red-600" />
                </div>
                <div>
                  <div className="font-semibold">Maria Garcia</div>
                  <div className="text-sm text-gray-600">O+ Blood Donor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-red-50 to-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have questions? Want to partner with us? We'd love to hear from you.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600">+250798672283</p>
              <p className="text-gray-500 text-sm">24/7 Emergency Support</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Email Us</h3>
              <p className="text-gray-600">umulisaalicepascaline@gmail.com</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Medical Center Dr</p>
              <p className="text-gray-500 text-sm">Boston, MA 02115</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-gray-600 mb-4">Follow us on social media</p>
            <div className="flex justify-center space-x-4">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-red-700">
                f
              </div>
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-red-700">
                t
              </div>
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-red-700">
                in
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
