const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85'

export default function FoodImage({ src, alt, ...props }) {
  const handleError = (event) => {
    if (!event.currentTarget.src.includes('photo-1512621776951-a57141f2eefd')) {
      event.currentTarget.src = FALLBACK_IMAGE
    }
  }

  return <img src={src} alt={alt} onError={handleError} {...props} />
}
