import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Cog,
  Users,
  Award,
  Wrench,
  Settings,
  FileText,
  MessageSquare,
  ArrowRight,
  Clock,
  Building2,
  FileCheck,
} from 'lucide-react';

const clients = [
  {
    name: 'Monte Carlo',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Monte_Carlo_%28brand%29_logo.svg/200px-Monte_Carlo_%28brand%29_logo.svg.png',
  },
  {
    name: 'Nike',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/200px-Logo_NIKE.svg.png',
  },
  {
    name: 'Puma',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Puma_logo.svg/200px-Puma_logo.svg.png',
  },
  {
    name: 'Adidas',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/200px-Adidas_Logo.svg.png',
  },
  {
    name: 'Soch',
    logo: 'https://images.pexels.com/photos/5632396/pexels-photo-5632396.jpeg?w=200&q=80',
  },
  {
    name: 'Miniso',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/MINISO_logo.svg/200px-MINISO_logo.svg.png',
  },
  {
    name: "Rare Rabbit",
    logo: 'https://images.pexels.com/photos/5632398/pexels-photo-5632398.jpeg?w=200&q=80',
  },
  {
    name: "Haldiram's",
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Haldiram%27s_logo.svg/200px-Haldiram%27s_logo.svg.png',
  },
  {
    name: 'Honda',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Honda.svg/200px-Honda.svg.png',
  },
  {
    name: 'Bodycare',
    logo: 'https://images.pexels.com/photos/5632400/pexels-photo-5632400.jpeg?w=200&q=80',
  },
  {
    name: 'Om',
    logo: 'https://images.pexels.com/photos/5632401/pexels-photo-5632401.jpeg?w=200&q=80',
  },
];

function ClientLogoFallback({ name }: { name: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-xl">
      <span className="text-secondary-700 font-bold text-sm text-center px-2 leading-tight">
        {name}
      </span>
    </div>
  );
}

function ClientLogo({ client }: { client: { name: string; logo: string } }) {
  const [error, setError] = useState(false);
  return (
    <div className="flex items-center justify-center h-16 px-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {error ? (
        <ClientLogoFallback name={client.name} />
      ) : (
        <img
          src={client.logo}
          alt={client.name}
          className="max-h-10 max-w-[120px] object-contain grayscale hover:grayscale-0 transition-all duration-300"
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-sm shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="bg-white rounded-lg px-2 py-1 shadow-sm">
                <img
                  src="/images/Bold_Logo_with_Horizontal_Metallic_Slats.jpg"
                  alt="Anushree Shutters"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Products', 'About', 'Services', 'Clients', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`font-medium transition-colors hover:opacity-80 ${
                    isScrolled ? 'text-secondary-700' : 'text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className={`px-5 py-2.5 rounded-lg font-semibold transition-all ${
                  isScrolled
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-white text-primary-700 hover:bg-gray-100'
                }`}
              >
                Get Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 ${isScrolled ? 'text-secondary-800' : 'text-white'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg animate-slide-down">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'Products', 'About', 'Services', 'Clients', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-secondary-700 hover:bg-gray-50 rounded-lg"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full px-4 py-2 bg-primary-600 text-white text-center rounded-lg font-semibold"
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary-900 via-primary-900 to-secondary-900"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-900/50 via-transparent to-secondary-900/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Entrance Automation
              <br />
              <span className="text-primary-400">&amp; Security Solutions</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Premium quality rolling shutters, boom barriers, sliding doors, and
              automated access systems for residential, commercial, and industrial
              projects across PAN India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('products')}
                className="px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Explore Products <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                Contact Us <Phone className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-white rotate-90" />
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Our Products
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 mt-2 mb-4">
              Premium Entrance Solutions
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Comprehensive rolling shutters, boom barriers, sliding doors, and automatic gates solutions — engineered for durability, security, and seamless performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              {
                title: 'Rolling Shutters',
                description:
                  'Our rolling shutters are built for demanding commercial and industrial environments. Fabricated from high-tensile galvanised steel or aluminium profiles, they deliver exceptional strength, weather resistance, and long operational life. Available in manual crank, chain-operated, and motorised variants, each shutter is precision-engineered for smooth, quiet operation. Features include fire-rated options for safety compliance, perforated profiles for ventilation and visibility, insulated slats for temperature control, and stainless-steel bottom bars with anti-lift hooks. We customise dimensions, finishes, and automation levels to suit retail showrooms, warehouses, factories, hospitals, and residential garages.',
                image:
                  '/images/files_10691905-2026-06-30T19-23-14-788Z-files_10691905-2026-06-29T11-10-59-224Z-files_10691905-2026-06-29T11-10-02-313Z-files_10691905-2026-06-29T11-07-46-652Z-files_10691905-2026-06-29T10-50-53-277Z-image.png',
                features: ['Motorised & Manual', 'Fire Rated Options', 'Perforated & Insulated Slats', 'Custom Dimensions', 'Anti-Lift Security'],
              },
              {
                title: 'Boom Barriers',
                description:
                  'Our boom barriers provide fast, reliable, and intelligent vehicle access control for parking facilities, toll plazas, corporate campuses, housing societies, and industrial premises. The heavy-duty aluminium boom arms — available in straight, folding, and articulated configurations up to 6 metres — are driven by high-torque AC motors with built-in safety clutch mechanisms. Integration options include RFID card readers, UHF long-range readers, loop detectors, intercom systems, and barrier management software for complete access control. Safety photocells and amber warning lights are standard, and a built-in battery backup ensures uninterrupted operation during power failures.',
                image:
                  'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&q=80',
                features: ['RFID & UHF Integration', 'Loop Detectors', 'Battery Backup', 'Up to 6m Boom Arm', 'Safety Photocells'],
              },
              {
                title: 'Sliding Doors',
                description:
                  'Our automatic sliding doors combine elegant aesthetics with whisper-quiet, energy-efficient operation, making them ideal for retail stores, hotels, hospitals, airports, and corporate offices. Powered by premium European-grade drives, the doors feature microprocessor-controlled logic for precise opening and closing speeds, adjustable hold-open times, and obstacle detection through safety sensors. Frames are available in powder-coated aluminium or stainless steel, accommodating single, bi-parting, and telescopic configurations. Low-energy and full-energy modes, night-lock functions, and breakout panels for emergency egress are standard. All systems comply with EN 16005 safety standards.',
                image:
                  '/images/files_10691905-2026-06-30T19-23-15-504Z-files_10691905-2026-06-29T11-10-59-777Z-files_10691905-2026-06-29T11-10-02-510Z-files_10691905-2026-06-29T11-07-48-472Z-files_10691905-2026-06-29T10-51-46-649Z-image.png',
                features: ['Microprocessor Controlled', 'Safety Obstacle Sensors', 'Single & Bi-Parting', 'Breakout Emergency Panel', 'EN 16005 Compliant'],
              },
              {
                title: 'Automatic Gates',
                description:
                  'Our automatic gate systems deliver robust, secure, and smooth entry management for residential colonies, commercial complexes, farmhouses, and industrial facilities. We supply and install swing gate operators, underground actuators, and high-speed sliding gate motors suited for leaf widths up to 8 metres and weights up to 2,500 kg. Each system includes infrared safety beams, flashing warning lights, and mechanical stop buffers. Access can be managed via remote control, keypad, intercom video station, RFID card, or smartphone app integration. Backup battery packs keep gates operational during power cuts, and manual release mechanisms allow safe manual operation in any emergency.',
                image:
                  '/images/files_10691905-2026-06-30T19-23-16-945Z-files_10691905-2026-06-29T11-11-01-259Z-files_10691905-2026-06-29T11-10-03-604Z-files_10691905-2026-06-29T11-07-49-772Z-files_10691905-2026-06-29T10-52-16-154Z-image.png',
                features: ['Swing & Sliding Options', 'Up to 8m / 2500kg', 'Remote & App Control', 'Safety Beams & Backup Battery', 'Underground Actuators'],
              },
            ].map((product, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">{product.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-secondary-600 mb-5 leading-relaxed text-sm">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:gap-16">
            <div>
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 mt-2 mb-6">
                Trusted Partner for Entrance Automation
              </h2>
              <div className="space-y-4 text-secondary-600">
                <p>
                  Anushree Shutters is a trusted provider of high-quality entrance
                  automation and security solutions, specialising in the supply,
                  installation, and maintenance of rolling shutters, boom barriers,
                  sliding doors, and automatic gates for projects across PAN India.
                </p>
                <p>
                  With a commitment to quality, innovation, and customer
                  satisfaction, we deliver reliable solutions that meet the diverse
                  requirements of residential, commercial, industrial, and
                  institutional projects. Our clients include leading national and
                  international retail brands, automotive showrooms, food chains, and
                  housing developments.
                </p>
                <p>
                  Our experienced team works closely with architects, builders,
                  contractors, and business owners to design and install systems that
                  seamlessly integrate with new developments as well as existing
                  structures. Every installation is carried out with precision,
                  ensuring smooth operation, enhanced safety, long-term durability,
                  and minimal maintenance.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8">
                {[
                  { icon: Award, value: '8+', label: 'Years Experience' },
                  { icon: Building2, value: '100+', label: 'Projects' },
                  { icon: MapPin, value: '35+', label: 'Cities' },
                  { icon: Users, value: '200+', label: 'Happy Clients' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-secondary-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-secondary-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mt-20 lg:mt-28">
            <div className="text-center mb-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-secondary-900">
                Why Choose Us
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Award,
                  title: 'Premium Quality',
                  description:
                    'We use premium-grade materials and advanced technology for superior performance.',
                },
                {
                  icon: Users,
                  title: 'Expert Team',
                  description:
                    'Experienced professionals delivering precision installations with exceptional workmanship.',
                },
                {
                  icon: MapPin,
                  title: 'PAN India Presence',
                  description:
                    'Serving clients across India with a wide network of installation and support teams.',
                },
                {
                  icon: Settings,
                  title: 'Custom Solutions',
                  description:
                    'Tailored designs that meet your specific requirements and architectural needs.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors"
                >
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h4 className="text-lg font-bold text-secondary-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-secondary-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-28 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2 mb-4">
              Comprehensive Solutions
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              End-to-end services from consultation to installation and ongoing
              maintenance support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Wrench,
                title: 'Supply & Installation',
                description:
                  'Complete supply and professional installation of all entrance automation systems with precision engineering.',
              },
              {
                icon: Cog,
                title: 'Maintenance & Support',
                description:
                  'Regular maintenance services and prompt support to ensure optimal performance and longevity of your systems.',
              },
              {
                icon: FileText,
                title: 'Custom Design',
                description:
                  'Bespoke entrance solutions designed to match your architectural vision and specific functional requirements.',
              },
              {
                icon: MessageSquare,
                title: 'Consultation',
                description:
                  'Expert consultation for architects, builders, and contractors to plan the perfect entrance systems.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-secondary-800/50 border border-secondary-700/50 hover:border-primary-500/50 transition-all"
              >
                <div className="w-14 h-14 bg-primary-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                  <service.icon className="w-7 h-7 text-primary-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Our Clients
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 mt-2 mb-4">
              Trusted by Leading Brands
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              From global retail giants to beloved Indian brands, we have secured
              and automated entrances for 200+ happy clients across India.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {clients.map((client, index) => (
              <ClientLogo key={index} client={client} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="bg-gray-50 rounded-2xl shadow-xl p-8 lg:p-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-2">
                Get a Free Quote
              </h3>
              <p className="text-secondary-600 mb-8">
                Fill out the form below and our team will get back to you within 24
                hours.
              </p>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Product Required
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white">
                    <option value="">Select a product</option>
                    <option value="rolling-shutter">Rolling Shutter</option>
                    <option value="boom-barrier">Boom Barrier</option>
                    <option value="sliding-door">Sliding Door</option>
                    <option value="automatic-gate">Automatic Gate</option>
                    <option value="multiple">Multiple Products</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none bg-white"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-all transform hover:scale-[1.02]"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">
                  Contact Information
                </h3>
                <p className="text-secondary-600">
                  Have questions? Reach out to us directly and our team will assist
                  you.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">Phone</h4>
                    <p className="text-secondary-600">+91 9310276582</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">Email</h4>
                    <p className="text-secondary-600">anushreeshutters@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">Address</h4>
                    <p className="text-secondary-600">
                      Ground Floor, K-1 Extension,
                      <br />
                      Mohan Garden, Uttam Nagar,
                      <br />
                      New Delhi - 110059
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileCheck className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">GST Number</h4>
                    <p className="text-secondary-600 font-mono tracking-wide">07ABFCA3468F1ZP</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">
                      Business Hours
                    </h4>
                    <p className="text-secondary-600">
                      Monday – Saturday: 9:00 AM – 8:00 PM
                    </p>
                    <p className="text-secondary-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-4">
                <div className="bg-white rounded-lg px-2 py-1 inline-block">
                  <img
                    src="/images/Bold_Logo_with_Horizontal_Metallic_Slats.jpg"
                    alt="Anushree Shutters"
                    className="h-10 w-auto object-contain"
                  />
                </div>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Trusted provider of high-quality rolling shutters, boom barriers,
                sliding doors, and automatic gates across PAN India. Committed to
                quality, innovation, and customer satisfaction.
              </p>
              <div className="text-sm text-gray-500 space-y-1">
                <p>GST: 07ABFCA3468F1ZP</p>
                <p>anushreeshutters@gmail.com</p>
                <p>+91 9310276582</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-gray-400">
                {['Products', 'About', 'Services', 'Clients', 'Contact'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="hover:text-primary-400 transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Products</h4>
              <ul className="space-y-3 text-gray-400">
                {[
                  'Rolling Shutters',
                  'Boom Barriers',
                  'Sliding Doors',
                  'Automatic Gates',
                ].map((product) => (
                  <li key={product}>
                    <button
                      onClick={() => scrollToSection('products')}
                      className="hover:text-primary-400 transition-colors"
                    >
                      {product}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Anushree Shutters. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0 text-sm text-gray-400">
              <a href="#" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
