import showroom from '../../assets/showroom.webp'
export default function HeroSection() {
  return (
    <>
      <link rel="preload" as="image" href={showroom} fetchPriority="high" />
      <section
        className="showroom"
        aria-label="Welcome to The Garage"
        style={{ backgroundImage: `url("${showroom}")` }}
      />
    </>
  )
}
