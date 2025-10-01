import { useEffect, useRef } from 'react';
import { Lightbulb, Shield, Leaf, Users } from 'lucide-react';

const AboutSection = () => {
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
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Cutting-edge solar technology and smart energy solutions for maximum efficiency.',
    },
    {
      icon: Shield,
      title: 'Reliability',
      description: '25-year warranty and proven track record with 500+ successful installations.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Committed to reducing carbon footprint and promoting clean renewable energy.',
    },
    {
      icon: Users,
      title: 'Service',
      description: 'Dedicated customer support and maintenance services for complete peace of mind.',
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-soft-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-energy-black mb-4">
            About <span className="text-primary">SolarTech</span>
          </h2>
          <p className="text-xl text-energy-black-muted max-w-3xl mx-auto">
            Leading the renewable energy revolution with innovative solar solutions 
            that power homes and businesses towards a sustainable future.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="fade-in">
            <h3 className="text-2xl font-bold text-energy-black mb-4">Our Mission</h3>
            <p className="text-lg text-energy-black-muted mb-6 leading-relaxed">
              To accelerate the world's transition to sustainable energy by providing 
              accessible, reliable, and innovative solar solutions. We believe in empowering 
              communities with clean energy that benefits both the environment and their economic future.
            </p>
            <div className="w-16 h-1 bg-gradient-solar rounded-full"></div>
          </div>

          <div className="fade-in">
            <h3 className="text-2xl font-bold text-energy-black mb-4">Our Vision</h3>
            <p className="text-lg text-energy-black-muted mb-6 leading-relaxed">
              A world powered entirely by clean, renewable energy where every home and 
              business has access to affordable solar solutions. We envision communities 
              that are energy-independent and environmentally responsible.
            </p>
            <div className="w-16 h-1 bg-gradient-solar rounded-full"></div>
          </div>
        </div>

        {/* Values Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="fade-in">
              <div className="bg-card p-8 rounded-xl shadow-soft hover:shadow-large transition-all duration-500 hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-gradient-solar rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-energy-black mb-3">{value.title}</h4>
                <p className="text-energy-black-muted leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 bg-gradient-energy rounded-2xl p-12 text-center">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="fade-in">
              <div className="text-4xl md:text-5xl font-bold text-primary-light mb-2">15+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div className="fade-in">
              <div className="text-4xl md:text-5xl font-bold text-primary-light mb-2">500+</div>
              <div className="text-gray-300">Happy Customers</div>
            </div>
            <div className="fade-in">
              <div className="text-4xl md:text-5xl font-bold text-primary-light mb-2">15MW</div>
              <div className="text-gray-300">Solar Installed</div>
            </div>
            <div className="fade-in">
              <div className="text-4xl md:text-5xl font-bold text-primary-light mb-2">98%</div>
              <div className="text-gray-300">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;