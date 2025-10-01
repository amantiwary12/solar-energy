import { useEffect, useRef } from 'react';
import { 
  Zap, 
  Wrench, 
  Smartphone, 
  Home, 
  Building, 
  Battery,
  ArrowRight,
  Sun
} from 'lucide-react';

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.fade-in');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('visible');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Sun,
      title: 'Solar Panel Installation',
      description: 'Professional installation of high-efficiency solar panels tailored to your property\'s specific needs and energy requirements.',
      features: ['Site Assessment', 'Custom Design', 'Professional Installation', '25-Year Warranty'],
      gradient: 'from-solar-blue to-solar-blue-dark'
    },
    {
      icon: Wrench,
      title: 'Solar Maintenance',
      description: 'Comprehensive maintenance services to ensure your solar system operates at peak efficiency throughout its lifetime.',
      features: ['Regular Inspections', 'Performance Monitoring', 'Cleaning Services', 'Repair & Replacement'],
      gradient: 'from-primary to-primary-dark'
    },
    {
      icon: Smartphone,
      title: 'Smart Energy Solutions',
      description: 'Advanced IoT-enabled monitoring systems and smart inverters for real-time energy management and optimization.',
      features: ['Real-time Monitoring', 'Mobile App Control', 'Energy Analytics', 'Smart Grid Integration'],
      gradient: 'from-solar-blue-light to-solar-blue'
    },
    {
      icon: Home,
      title: 'Residential Solar',
      description: 'Complete solar solutions for homes, reducing electricity bills and increasing property value with clean energy.',
      features: ['Home Energy Audit', 'Roof Analysis', 'Financing Options', 'Net Metering Setup'],
      gradient: 'from-primary-dark to-energy-black'
    },
    {
      icon: Building,
      title: 'Commercial Solar',
      description: 'Large-scale solar installations for businesses, reducing operational costs and carbon footprint significantly.',
      features: ['Commercial Assessment', 'Scalable Solutions', 'Tax Incentives', 'ROI Analysis'],
      gradient: 'from-solar-blue to-primary'
    },
    {
      icon: Battery,
      title: 'Energy Storage',
      description: 'Battery backup solutions for energy independence, storing excess solar power for use during outages or peak hours.',
      features: ['Battery Installation', 'Backup Power', 'Grid Independence', 'Load Management'],
      gradient: 'from-primary to-solar-blue-light'
    }
  ];

  return (
    <section ref={sectionRef} id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-energy-black mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-energy-black-muted max-w-3xl mx-auto">
            Comprehensive solar energy solutions designed to meet your specific needs, 
            from residential installations to commercial energy systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="fade-in">
              <div className="service-card group cursor-pointer">
                {/* Icon Header */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-solar-blue-light/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-energy-black mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-energy-black-muted mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-energy-black-muted">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex items-center text-primary font-semibold group-hover:text-primary-dark transition-colors duration-300">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 fade-in">
          <div className="bg-gradient-energy rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Go Solar?
            </h3>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Get a free consultation and custom quote for your solar energy project. 
              Our experts will help you find the perfect solution for your needs.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-hero"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;