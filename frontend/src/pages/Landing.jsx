import { Link } from 'react-router-dom';
import { FaHeartbeat, FaHospital, FaBell, FaChartLine, FaShieldAlt, FaMapMarkerAlt, FaAward, FaHistory, FaClock, FaUsers, FaStar, FaArrowRight, FaCheck, FaTint, FaPhone, FaUserMd, FaExclamationTriangle, FaLock, FaSearch, FaAmbulance } from 'react-icons/fa';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <FaHeartbeat className="text-red-600 text-2xl" />
                <span className="text-xl font-bold text-gray-900">LifeLink</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="#" className="text-gray-700 hover:text-red-600">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-red-600">About</Link>
              <Link to="/login" className="text-gray-700 hover:text-red-600">Sign in</Link>
              <Link to="/register" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Get started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-full mb-6">
                <FaBell className="mr-2" />
                Live blood requests across hospitals
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                A drop of blood. A lifetime saved.
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                LifeLink connects verified hospitals with willing blood donors. Hospitals post requests, donors respond — no calls, no chains, no waiting.
              </p>
              <div className="flex space-x-4">
                <Link to="/register" className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 flex items-center">
                  Become a donor <FaArrowRight className="ml-2" />
                </Link>
                <Link to="/register" className="border border-red-600 text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50">
                  Register hospital
                </Link>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Doctor with patient" className="rounded-lg shadow-xl" />
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                <FaExclamationTriangle className="inline mr-1" /> Urgent: O- needed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHospital className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified hospitals</h3>
              <p className="text-gray-600">All hospitals are verified and authenticated</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaSearch className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time matching</h3>
              <p className="text-gray-600">Instant matching with compatible donors</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Respond in minutes</h3>
              <p className="text-gray-600">Quick response time for emergency requests</p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">12,480+</div>
              <div className="text-gray-600">Lives saved</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">8,200+</div>
              <div className="text-gray-600">Active donors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">320+</div>
              <div className="text-gray-600">Verified hospitals</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">&lt; 5 min</div>
              <div className="text-gray-600">Average response</div>
            </div>
          </div>

          {/* What LifeLink Does */}
          <div className="text-center mb-16">
            <div className="text-red-600 font-semibold mb-4">WHAT LIFELINK DOES</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">An end-to-end blood donation network</h2>
          </div>

          {/* Process Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FaHospital className="text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Hospital requests</h3>
              <p className="text-gray-600 text-sm">Verified hospitals post requests with blood type, units needed and urgency.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FaSearch className="text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Smart matching</h3>
              <p className="text-gray-600 text-sm">We surface compatible, available donors based on blood type and location.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FaBell className="text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Instant notifications</h3>
              <p className="text-gray-600 text-sm">Donors are alerted the moment a matching request goes live near them.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FaChartLine className="text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Donation tracking</h3>
              <p className="text-gray-600 text-sm">Every accepted donation is logged from scheduling to fulfillment.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FaUsers className="text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Live request status</h3>
              <p className="text-gray-600 text-sm">Hospitals see real-time donor responses and update request status.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FaShieldAlt className="text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Privacy & safety</h3>
              <p className="text-gray-600 text-sm">Role-based access, verified accounts, and secure handling of donor data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* For Donors Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Donor" className="rounded-lg shadow-xl" />
              <div className="bg-red-600 text-white p-4 rounded-lg mt-4">
                <div className="flex items-center space-x-2">
                  <FaAward className="text-2xl" />
                  <span className="font-semibold">Donor of the Month</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-red-600 font-semibold mb-4">FOR DONORS</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Donating has never felt this rewarding</h2>
              <p className="text-gray-600 mb-8">
                Join thousands of heroes saving lives every day. Get notified when your blood type is needed near you, track your impact, and earn recognition for your contributions.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <FaBell className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Real-time alerts</h4>
                    <p className="text-gray-600 text-sm">Get notified instantly when your blood type is needed</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <FaMapMarkerAlt className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Hospitals near you</h4>
                    <p className="text-gray-600 text-sm">Find donation centers and hospitals in your area</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <FaAward className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Achievements & badges</h4>
                    <p className="text-gray-600 text-sm">Earn recognition for your life-saving contributions</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <FaHistory className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Donation history</h4>
                    <p className="text-gray-600 text-sm">Track your impact and donation milestones</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Hospitals Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-red-600 font-semibold mb-4">FOR HOSPITALS</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Find the right donor — in minutes, not days</h2>
              <p className="text-gray-600 mb-8">
                Post blood requests and get instant responses from verified donors. Our smart matching system ensures you find compatible donors quickly when time matters most.
              </p>
              <div className="space-y-4 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-semibold mb-2">Post requests in seconds</h4>
                  <p className="text-gray-600 text-sm">Create blood requests with type, units, and urgency level</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h4 className="font-semibold mb-2">See live donor responses</h4>
                  <p className="text-gray-600 text-sm">Track responses in real-time and coordinate with donors</p>
                </div>
              </div>
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700">
                Register your hospital
              </button>
            </div>
            <div>
              <div className="bg-red-600 text-white p-6 rounded-lg mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold">ACTIVE REQUEST</span>
                  <span className="bg-white text-red-600 px-2 py-1 rounded text-sm font-semibold">HIGH URGENCY</span>
                </div>
                <h3 className="text-xl font-bold mb-2">St. Mary Hospital</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-semibold">O+</span>
                    <span className="text-sm">needed</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-semibold">O-</span>
                    <span className="text-sm">needed</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-semibold">AB+</span>
                    <span className="text-sm">needed</span>
                  </div>
                </div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 text-red-600">
                  <FaUsers className="text-xl" />
                  <span className="font-semibold">3 donors responded in the last 12 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blood Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-red-600 font-semibold mb-4">EVERY TYPE MATTERS</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Know your blood type. Save a life.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every blood type plays a role. O- is the universal donor; AB+ is the universal recipient.
            </p>
          </div>
          <div className="flex justify-center space-x-4 mb-16">
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((type) => (
              <div key={type} className="flex items-center space-x-2 bg-red-50 px-4 py-2 rounded-lg">
                <FaTint className="text-red-600" />
                <span className="font-semibold text-gray-900">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-red-600 font-semibold mb-4">LOVED BY THE COMMUNITY</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Real people. Real impact.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-red-600" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"We filled an O- emergency request in under 10 minutes. LifeLink is now part of our protocol."</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <FaUserMd className="text-red-600" />
                </div>
                <div>
                  <div className="font-semibold">Dr. Amina K.</div>
                  <div className="text-sm text-gray-600">Hematologist, St. Mary</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-red-600" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"As a regular donor, I love getting notified when my blood type is needed nearby. It's so convenient!"</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <FaHeartbeat className="text-red-600" />
                </div>
                <div>
                  <div className="font-semibold">James R.</div>
                  <div className="text-sm text-gray-600">O+ Donor</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-red-600" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"The platform has transformed how we handle blood shortages. Response times are incredible."</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <FaHospital className="text-red-600" />
                </div>
                <div>
                  <div className="font-semibold">Sarah T.</div>
                  <div className="text-sm text-gray-600">Blood Bank Manager</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-50 to-red-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaTint className="text-red-600 text-5xl mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to save a life today?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of donors and hospitals already on LifeLink.</p>
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 flex items-center">
              Create your account <FaArrowRight className="ml-2" />
            </Link>
            <Link to="/login" className="border border-red-600 text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50">
              Sign in
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center space-x-2 text-gray-600">
            <FaTint className="text-red-600" />
            <span>LifeLink · Built with care</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
