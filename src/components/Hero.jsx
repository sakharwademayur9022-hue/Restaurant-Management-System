import FoodImage from './FoodImage'

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Fresh from the kitchen</p>
        <h1>Good food is<br /><em>always nearby.</em></h1>
        <p className="hero-text">Choose a local favourite and get your meal delivered hot to your door.</p>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="plate">
          <FoodImage
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=90"
            alt="A colourful restaurant dish"
          />
        </div>
        <span className="leaf leaf-one">◒</span>
        <span className="leaf leaf-two">◒</span>
      </div>
    </section>
  )
}
