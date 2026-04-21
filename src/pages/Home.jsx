import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await api.getTestimonials();
      if (response.success) {
        setTestimonials(response.data);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <>
      <section className="hero h-screen relative overflow-hidden flex items-center justify-center text-center">
        <img 
          className="absolute top-0 left-0 w-full h-[120%] object-cover opacity-40 grayscale"
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600" 
          alt="Coffee"
        />
        <div className="relative z-10 px-5">
          <h1 className="font-playfair text-[clamp(4rem,12vw,10rem)] leading-[0.9] mb-8 italic" data-reveal>
            The Aura <br /> Collective
          </h1>
          <p className="tracking-[8px] uppercase text-xs mb-12 text-aura-text-dim-dark" data-reveal>
            Artisanal Extractions / Grade A Roasts
          </p>
          <div className="flex gap-5 justify-center" data-reveal>
            <button onClick={() => navigate('/menu')} className="btn-aura">
              Explore the Lab
            </button>
            <button onClick={() => navigate('/subscriptions')} className="btn-aura">
              Become a Member
            </button>
          </div>
        </div>
      </section>
      
      <div className="py-20 border-y border-aura-border bg-gradient-to-br from-aura-surface-dark to-aura-accent/5">
        <div className="container mx-auto px-5 max-w-[1600px]">
          <h2 className="font-playfair text-5xl text-center mb-16 italic" data-reveal>
            Top Reservers Love Us
          </h2>
          {loading ? (
            <div className="text-center">Loading testimonials...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {testimonials.map((t, index) => (
                <div 
                  key={t.id} 
                  className="bg-aura-surface-dark border border-aura-border p-8 transition-all hover:border-aura-accent hover:-translate-y-1 hover:shadow-2xl" 
                  data-reveal
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-5 mb-5">
                    <div className="w-[70px] h-[70px] rounded-full bg-aura-accent flex items-center justify-center text-2xl font-bold text-aura-bg-dark">
                      {t.avatar}
                    </div>
                    <div>
                      <h3 className="text-xl">{t.name}</h3>
                      <span className="inline-block px-3 py-1 bg-aura-accent/20 border border-aura-accent rounded-full text-xs text-aura-accent">
                        {t.tier} Member
                      </span>
                    </div>
                  </div>
                  <div className="text-aura-accent text-xl my-4">{renderStars(t.rating)}</div>
                  <p className="text-aura-dim text-sm italic leading-7 mb-4">"{t.text}"</p>
                  <div className="pt-5 border-t border-aura-border flex justify-between text-aura-accent text-sm">
                    <span>📅 {t.bookings} bookings</span>
                    <span>💰 ${t.spent.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;