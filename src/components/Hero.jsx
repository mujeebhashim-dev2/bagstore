import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg-glow"></div>
      <div className="container hero-content">
        <h1 className="animate-fade-in">
          Carry Your Future <br />
          <span className="text-gradient">With Style.</span>
        </h1>
        <p className="animate-fade-in delay-100">
          Discover the most durable, vibrant, and ergonomic school bags designed to make a statement while protecting your gear.
        </p>
        <div className="hero-buttons animate-fade-in delay-200">
          <button className="btn-primary">Shop Collection</button>
          <button className="btn-outline">View Lookbook</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
