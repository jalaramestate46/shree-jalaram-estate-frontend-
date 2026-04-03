import { Link } from "react-router-dom";
import { MdArrowForward, MdCheckCircle } from "react-icons/md";
import { FaPhone, FaShieldAlt, FaMapMarkerAlt, FaChartLine } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

export default function HeroSection({ homeStory }) {
  const heroKicker = homeStory?.kicker || "Premium Real Estate Solutions";
  const heroTitle = homeStory?.title || "Your Dream Property Awaits Here";
  const heroDescription =
    homeStory?.description ||
    "Discover curated properties in Surat's prime locations. Expert guidance, verified listings, and transparent deals for your perfect investment.";
  const primaryLabel = homeStory?.primaryLabel || "Explore Properties";
  const primaryPath = homeStory?.primaryPath || "/search";
  const secondaryLabel = homeStory?.secondaryLabel || "Talk to Advisor";
  const secondaryPath = homeStory?.secondaryPath || "/contactus";
  const heroImage = homeStory?.image || "/image.png";

  return (
    <section className="relative -mt-24 overflow-hidden pt-24 sm:pt-28">
      {/* Enhanced gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-sky-400/5 rounded-full blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Top badge with animation */}
        <div className="flex justify-center mb-8 animate-fadeInDown">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 backdrop-blur-sm">
            <HiSparkles className="h-4 w-4 text-primary animate-spin" style={{animationDuration: '3s'}} />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">
              {heroKicker}
            </span>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="space-y-8 animate-fadeInLeft">
            {/* Main headline with gradient */}
            <div className="space-y-4 md:space-y-3">
              <h1 className="text-5xl md:text-5xl lg:text-7xl font-black leading-tight md:leading-[1.05] text-white">
                {heroTitle.split(" ").slice(0, -2).join(" ") || heroTitle}
                <span className="block bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent">
                  {heroTitle.split(" ").slice(-2).join(" ") || ""}
                </span>
              </h1>
              
              <p className="text-lg md:text-lg text-slate-300 leading-relaxed md:leading-8 max-w-2xl">
                {heroDescription}
              </p>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-slate-200">
                <MdCheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Verified Properties</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <MdCheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Expert Advisors</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <MdCheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Best Returns</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 md:pt-4">
              <Link
                to={primaryPath}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/80 px-8 py-4 md:px-7 md:py-3.5 text-base md:text-sm font-bold text-slate-950 shadow-lg shadow-primary/40 transition duration-300 hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-1"
              >
                {primaryLabel}
                <MdArrowForward className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to={secondaryPath}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary/40 bg-white/5 px-8 py-4 md:px-7 md:py-3.5 text-base md:text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:border-primary/60 hover:bg-white/10"
              >
                <FaPhone className="h-4 w-4" />
                {secondaryLabel}
              </Link>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 md:gap-4 pt-8 md:pt-6 border-t border-slate-700">
              <div>
                <p className="text-3xl md:text-3xl lg:text-4xl font-black text-primary">1200+</p>
                <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Active Listings</p>
              </div>
              <div>
                <p className="text-3xl md:text-3xl lg:text-4xl font-black text-sky-400">5000+</p>
                <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl md:text-3xl lg:text-4xl font-black text-primary">15+</p>
                <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Years of Trust</p>
              </div>
            </div>
          </div>

          {/* Right side - Image and cards */}
          <div className="relative h-full animate-fadeInRight">
            {/* Main image container */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-sky-400/20 rounded-3xl blur-2xl group-hover:blur-0 transition duration-500" />
              
              <div className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-800/50 p-1 backdrop-blur">
                <img
                  src={heroImage}
                  alt="Premium real estate property"
                  className="h-[400px] md:h-[430px] lg:h-[500px] w-full rounded-3xl object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </div>

              {/* Floating card - Top left */}
              <div className="absolute -top-6 -left-6 md:top-6 md:left-6 animate-float">
                <div className="rounded-2xl border border-slate-600/50 bg-slate-800/90 backdrop-blur p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Verified</p>
                      <p className="text-sm font-bold text-white">Legal Screened</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card - Bottom right */}
              <div className="absolute -bottom-6 -right-6 md:bottom-6 md:right-6 animate-float" style={{animationDelay: '0.3s'}}>
                <div className="rounded-2xl border border-slate-600/50 bg-slate-800/90 backdrop-blur p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FaChartLine className="h-5 w-5 text-sky-400" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Smart</p>
                      <p className="text-sm font-bold text-white">Data-Backed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card - Top right */}
              <div className="absolute -top-4 -right-4 md:top-12 md:right-0 animate-float" style={{animationDelay: '0.6s'}}>
                <div className="rounded-2xl border border-slate-600/50 bg-slate-800/90 backdrop-blur p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Prime</p>
                      <p className="text-sm font-bold text-white">Locations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out;
        }
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out 0.1s both;
        }
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out 0.2s both;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
