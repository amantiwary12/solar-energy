import { ArrowRight, Play } from 'lucide-react';
import heroImage from '@/assets/hero-solar-panels.jpg';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Solar Panel Installation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-energy-black/70 via-energy-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-energy-black/60 via-transparent to-energy-black/30"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto fade-in visible">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary-light mb-6">
            <span className="text-sm font-medium">🌟 Leading Solar Solutions</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Power Your Future with
            <span className="block bg-gradient-to-r from-solar-blue-light to-primary bg-clip-text text-transparent">
              Clean Energy
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Transform your home or business with cutting-edge solar technology. 
            Sustainable, efficient, and cost-effective energy solutions for a brighter tomorrow.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToContact}
              className="btn-hero group"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            
            <button className="flex items-center px-6 py-3 text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              <Play className="mr-2 h-5 w-5" />
              Watch Video
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-light mb-2">500+</div>
              <div className="text-gray-300">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-light mb-2">15MW</div>
              <div className="text-gray-300">Energy Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-light mb-2">98%</div>
              <div className="text-gray-300">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements Animation */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-bounce"></div>
      <div className="absolute bottom-1/4 right-10 w-16 h-16 bg-solar-blue-light/20 rounded-full blur-lg animate-bounce delay-75"></div>
      <div className="absolute top-1/2 right-1/4 w-12 h-12 bg-accent/20 rounded-full blur-md animate-bounce delay-150"></div>
    </section>
  );
};

export default HeroSection;