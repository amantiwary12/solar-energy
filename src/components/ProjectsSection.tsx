import { useEffect, useRef } from 'react';
import { ExternalLink, MapPin, Zap } from 'lucide-react';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const ProjectsSection = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Residential Solar Installation',
      category: 'Residential',
      location: 'California, USA',
      capacity: '15kW',
      image: project1,
      description: 'Complete solar panel installation for a modern family home, reducing electricity bills by 90%.',
      stats: {
        panels: '45',
        savings: '$2,400/year',
        co2Reduction: '18 tons/year'
      }
    },
    {
      id: 2,
      title: 'Commercial Solar Farm',
      category: 'Commercial',
      location: 'Texas, USA',
      capacity: '500kW',
      image: project2,
      description: 'Large-scale solar farm installation for industrial manufacturing facility.',
      stats: {
        panels: '1,500',
        savings: '$85,000/year',
        co2Reduction: '600 tons/year'
      }
    },
    {
      id: 3,
      title: 'Smart Energy Solutions',
      category: 'Smart Tech',
      location: 'New York, USA',
      capacity: '25kW',
      image: project3,
      description: 'IoT-enabled solar system with smart monitoring and battery storage integration.',
      stats: {
        panels: '75',
        savings: '$4,200/year',
        co2Reduction: '30 tons/year'
      }
    },
    {
      id: 4,
      title: 'School Solar Project',
      category: 'Educational',
      location: 'Florida, USA',
      capacity: '100kW',
      image: project1,
      description: 'Educational institution solar installation with student learning integration.',
      stats: {
        panels: '300',
        savings: '$18,000/year',
        co2Reduction: '120 tons/year'
      }
    },
    {
      id: 5,
      title: 'Community Solar Garden',
      category: 'Community',
      location: 'Colorado, USA',
      capacity: '1MW',
      image: project2,
      description: 'Community-owned solar garden serving 200+ local households.',
      stats: {
        panels: '3,000',
        savings: '$180,000/year',
        co2Reduction: '1,200 tons/year'
      }
    },
    {
      id: 6,
      title: 'Agricultural Solar Project',
      category: 'Agricultural',
      location: 'Arizona, USA',
      capacity: '200kW',
      image: project3,
      description: 'Agrivoltaic system combining solar energy generation with sustainable farming.',
      stats: {
        panels: '600',
        savings: '$35,000/year',
        co2Reduction: '240 tons/year'
      }
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="py-24 bg-soft-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-energy-black mb-4">
            Our <span className="text-primary">Projects</span>
          </h2>
          <p className="text-xl text-energy-black-muted max-w-3xl mx-auto">
            Explore our portfolio of successful solar installations across residential, 
            commercial, and community projects that are making a real difference.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <div key={project.id} className="fade-in">
              <div className="project-card group">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="overlay">
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-3 hover:bg-white/30 transition-colors">
                        <ExternalLink className="h-6 w-6 text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary/90 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Capacity Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-energy-black/90 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                      {project.capacity}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-card">
                  <h3 className="text-xl font-bold text-energy-black mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center text-energy-black-muted mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{project.location}</span>
                  </div>

                  <p className="text-energy-black-muted mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{project.stats.panels}</div>
                      <div className="text-xs text-energy-black-muted">Solar Panels</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{project.stats.savings}</div>
                      <div className="text-xs text-energy-black-muted">Annual Savings</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="fade-in">
          <div className="bg-gradient-energy rounded-2xl p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-8">
              Our Collective Impact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center justify-center mb-4">
                  <Zap className="h-8 w-8 text-primary-light mr-2" />
                  <span className="text-4xl font-bold text-primary-light">2.5GW</span>
                </div>
                <div className="text-gray-300">Total Energy Generated</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-4">
                  <span className="text-4xl font-bold text-primary-light">8,500</span>
                  <span className="text-xl text-primary-light ml-1">tons</span>
                </div>
                <div className="text-gray-300">CO₂ Emissions Reduced</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-4">
                  <span className="text-4xl font-bold text-primary-light">$12M</span>
                </div>
                <div className="text-gray-300">Customer Savings</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-4">
                  <span className="text-4xl font-bold text-primary-light">500+</span>
                </div>
                <div className="text-gray-300">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;