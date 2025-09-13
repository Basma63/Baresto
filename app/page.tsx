"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Menu, X, ChevronLeft, ChevronRight, Star, Clock, MapPin, Phone } from "lucide-react"
import Link from "next/link"

const ReservationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Reservation submitted:", formData)
    onClose()
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      specialRequests: "",
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: "rgb(36, 37, 39)" }}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-serif font-bold" style={{ color: "rgb(255, 255, 255)" }}>
              Make Reservation
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white"
                style={{
                  backgroundColor: "rgb(24, 25, 27)",
                  borderColor: "rgb(71, 53, 41)",
                  focusRingColor: "rgb(227, 192, 134)",
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white"
                style={{
                  backgroundColor: "rgb(24, 25, 27)",
                  borderColor: "rgb(71, 53, 41)",
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white"
                style={{
                  backgroundColor: "rgb(24, 25, 27)",
                  borderColor: "rgb(71, 53, 41)",
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white"
                  style={{
                    backgroundColor: "rgb(24, 25, 27)",
                    borderColor: "rgb(71, 53, 41)",
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                  Time *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white"
                  style={{
                    backgroundColor: "rgb(24, 25, 27)",
                    borderColor: "rgb(71, 53, 41)",
                  }}
                >
                  <option value="">Select Time</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="17:30">5:30 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="20:30">8:30 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                Number of Guests *
              </label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white"
                style={{
                  backgroundColor: "rgb(24, 25, 27)",
                  borderColor: "rgb(71, 53, 41)",
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                Special Requests
              </label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-white resize-none"
                style={{
                  backgroundColor: "rgb(24, 25, 27)",
                  borderColor: "rgb(71, 53, 41)",
                }}
                placeholder="Dietary restrictions, special occasions, etc."
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border rounded-md font-medium transition-colors"
                style={{
                  borderColor: "rgb(227, 192, 134)",
                  color: "rgb(227, 192, 134)",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 rounded-md font-medium transition-colors"
                style={{
                  backgroundColor: "rgb(227, 192, 134)",
                  color: "rgb(24, 25, 27)",
                }}
              >
                Reserve Table
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function BarestoHome() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const heroSlides = [
    {
      image: "/gourmet-food-plating-fine-dining.jpg",
      subtitle: "SAVOR PERFECTION",
      title: "Experience Flavorful Creations",
      description: "Where artistry meets expertise to create a symphony of flavor",
    },
    {
      image: "/luxury-restaurant-interior-warm-lighting.jpg",
      subtitle: "CULINARY EXCELLENCE",
      title: "Memorable Dining Experience",
      description: "Indulge in our chef's masterpieces crafted with passion and precision",
    },
    {
      image: "/elegant-restaurant-chef-in-kitchen.jpg",
      subtitle: "ARTISAN CUISINE",
      title: "Taste the Extraordinary",
      description: "Every dish tells a story of tradition, innovation, and culinary mastery",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "rgb(24, 25, 27)" }}>
      <ReservationModal isOpen={isReservationModalOpen} onClose={() => setIsReservationModalOpen(false)} />

      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "backdrop-blur-sm py-2" : "bg-transparent py-4"
        }`}
        style={{ backgroundColor: scrolled ? "rgba(71, 53, 41, 0.95)" : "transparent" }}
      >
        <nav className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Left Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection("home")}
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("menu")}
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Menu
              </button>
              <Link href="/booking">
                <button
                  className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                  style={{ color: "rgb(227, 192, 134)" }}
                >
                  Booking
                </button>
              </Link>
            </div>

            {/* Logo */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-all duration-500 ${
                  scrolled ? "w-6 h-6" : ""
                }`}
                style={{ backgroundColor: "rgb(227, 192, 134)" }}
              >
                <div
                  className={`rounded-full flex items-center justify-center transition-all duration-500 ${
                    scrolled ? "w-4 h-4" : "w-6 h-6"
                  }`}
                  style={{ backgroundColor: "rgb(24, 25, 27)" }}
                >
                  <div
                    className={`rounded-full transition-all duration-500 ${scrolled ? "w-1 h-1" : "w-2 h-2"}`}
                    style={{ backgroundColor: "rgb(227, 192, 134)" }}
                  ></div>
                </div>
              </div>
              <h1
                className={`font-serif font-bold transition-all duration-500 ${
                  scrolled ? "text-sm" : "text-2xl lg:text-3xl"
                }`}
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Baresto
              </h1>
              {!scrolled && (
                <p
                  className="text-xs tracking-[0.2em] uppercase mt-1 opacity-80"
                  style={{ color: "rgb(227, 192, 134)" }}
                >
                  Savor Perfection
                </p>
              )}
            </div>

            {/* Right Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection("about")}
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("blog")}
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Blog
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t" style={{ borderColor: "rgb(71, 53, 41)" }}>
              <div className="flex flex-col space-y-4 mt-4">
                {["Home", "Menu", "Booking", "About", "Blog", "Contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left text-white transition-colors text-sm tracking-wider uppercase"
                    style={{ color: "rgb(227, 192, 134)" }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section with Carousel */}
      <section
        id="home"
        className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        {/* Background Images */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          />
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-amber-400 transition-colors"
        >
          <ChevronLeft size={48} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-amber-400 transition-colors"
        >
          <ChevronRight size={48} />
        </button>

        {/* Content */}
        <div className="text-center z-10 px-6 max-w-4xl mx-auto">
          <div className="mb-12"></div>
          <h2
            className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold mb-8 leading-tight"
            style={{ color: "rgb(255, 255, 255)" }}
          >
            {heroSlides[currentSlide].title.split(" ").map((word, index) => (
              <span key={index} style={{ color: index === 1 ? "rgb(227, 192, 134)" : "rgb(255, 255, 255)" }}>
                {word}{" "}
              </span>
            ))}
          </h2>
          <p className="text-gray-300 text-lg lg:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            {heroSlides[currentSlide].description}
          </p>
          <div className="mb-20">
            <Link href="/menu">
              <button
                className="font-semibold px-10 py-4 rounded-full text-lg hover:scale-105 transition-transform"
                style={{ backgroundColor: "rgb(227, 192, 134)", color: "rgb(24, 25, 27)" }}
              >
                View Menu
              </button>
            </Link>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? "bg-amber-400" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Memorable Moments Section */}
      <section className="memorable-moments py-32 relative">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(36, 37, 39, 0.7), rgba(36, 37, 39, 0.7)), url('/luxury-restaurant-interior-warm-lighting.jpg')`,
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
              MEMORABLE MOMENTS
            </p>
            <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
              Creating <span style={{ color: "rgb(227, 192, 134)" }}>Unforgettable</span> Experiences
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Exquisite Cuisine", description: "Artfully crafted dishes using the finest ingredients" },
              { title: "Elegant Ambiance", description: "Sophisticated atmosphere perfect for special occasions" },
              {
                title: "Exceptional Service",
                description: "Personalized attention to every detail of your dining experience",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-lg backdrop-blur-sm border"
                style={{ backgroundColor: "rgba(36, 37, 39, 0.8)", borderColor: "rgba(71, 53, 41, 0.3)" }}
              >
                <h4 className="font-serif text-2xl font-bold mb-4" style={{ color: "rgb(227, 192, 134)" }}>
                  {item.title}
                </h4>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="about" className="py-32" style={{ backgroundColor: "rgb(36, 37, 39)" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
              DISCOVER
            </p>
            <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
              Our Story
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                At "Baresto," we believe in the power of good coffee and warm hospitality. Our journey began with a
                simple vision: to create a welcoming space where friends, families, and strangers alike could come
                together to enjoy delicious beverages, homemade treats, and meaningful connections.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                As a proud member of the community, we're committed to giving back and making a positive impact wherever
                we can. From supporting local artisans and farmers to hosting events that celebrate diversity and
                inclusion, we believe in using our platform to spread joy and goodwill in our neighborhood and beyond.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="transform transition-all duration-700 hover:scale-105">
                <img
                  src="/coffee-and-cookies-elegant-presentation.jpg"
                  alt="Coffee beans with latte art"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="transform transition-all duration-700 hover:scale-105 mt-8">
                <img
                  src="/gourmet-food-plating-fine-dining-presentation.jpg"
                  alt="Coffee preparation"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Happy Customers Section */}
      <section className="py-32 relative">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('/happy-customers-dining-in-luxury-restaurant.jpg')`,
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
              TESTIMONIALS
            </p>
            <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8">
              What Our <span style={{ color: "rgb(227, 192, 134)" }}>Guests</span> Say
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                rating: 5,
                review: "An absolutely divine experience. Every dish was a masterpiece!",
              },
              { name: "Michael Chen", rating: 5, review: "The attention to detail and service quality is unmatched." },
              { name: "Emma Williams", rating: 5, review: "Perfect for our anniversary. The ambiance was magical." },
            ].map((testimonial, index) => (
              <div key={index} className="bg-black/80 p-8 rounded-lg backdrop-blur-sm border border-amber-900/30">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" style={{ color: "rgb(227, 192, 134)" }} />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.review}"</p>
                <p className="font-semibold" style={{ color: "rgb(227, 192, 134)" }}>
                  — {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section - Drinks */}
      <section id="menu" className="py-32" style={{ backgroundColor: "rgb(24, 25, 27)" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
              OUR MENU
            </p>
            <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
              Signature <span style={{ color: "rgb(227, 192, 134)" }}>Beverages</span>
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-0 items-stretch mb-0">
            <div className="relative">
              <div
                className="h-full bg-fixed bg-cover bg-center min-h-[600px]"
                style={{
                  backgroundImage: `url('/premium-coffee-luxury-service.jpg')`,
                }}
              />
            </div>
            <div className="p-12 flex flex-col justify-center" style={{ backgroundColor: "rgb(36, 37, 39)" }}>
              <div className="space-y-8">
                {[
                  { name: "Espresso Romano", price: "$8", description: "Classic Italian espresso with lemon twist" },
                  { name: "Baresto Signature Blend", price: "$12", description: "Our house special coffee blend" },
                  {
                    name: "Vintage Wine Selection",
                    price: "$25-150",
                    description: "Curated wines from renowned vineyards",
                  },
                  {
                    name: "Artisan Cocktails",
                    price: "$18",
                    description: "Handcrafted cocktails with premium spirits",
                  },
                  { name: "Premium Tea Collection", price: "$10", description: "Finest teas from around the world" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-start border-b pb-6"
                    style={{ borderColor: "rgba(71, 53, 41, 0.3)" }}
                  >
                    <div>
                      <h4 className="font-serif text-xl font-semibold mb-2" style={{ color: "rgb(255, 255, 255)" }}>
                        {item.name}
                      </h4>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                    <span className="font-bold text-lg ml-4" style={{ color: "rgb(227, 192, 134)" }}>
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Menu Section - Foods */}
          <div className="grid lg:grid-cols-2 gap-0 items-stretch">
            <div
              className="order-2 lg:order-1 p-12 flex flex-col justify-center"
              style={{ backgroundColor: "rgb(36, 37, 39)" }}
            >
              <div className="space-y-8">
                {[
                  { name: "Wagyu Beef Tenderloin", price: "$85", description: "Premium wagyu with truffle sauce" },
                  { name: "Lobster Thermidor", price: "$65", description: "Fresh lobster in rich cream sauce" },
                  { name: "Duck Confit", price: "$55", description: "Slow-cooked duck with cherry gastrique" },
                  { name: "Truffle Risotto", price: "$45", description: "Creamy arborio rice with black truffle" },
                  {
                    name: "Chocolate Soufflé",
                    price: "$25",
                    description: "Warm chocolate soufflé with vanilla ice cream",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-start border-b pb-6"
                    style={{ borderColor: "rgba(71, 53, 41, 0.3)" }}
                  >
                    <div>
                      <h4 className="font-serif text-xl font-semibold mb-2" style={{ color: "rgb(255, 255, 255)" }}>
                        {item.name}
                      </h4>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                    <span className="font-bold text-lg ml-4" style={{ color: "rgb(227, 192, 134)" }}>
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div
                className="h-full bg-fixed bg-cover bg-center min-h-[600px]"
                style={{
                  backgroundImage: `url('/luxury-gourmet-food-presentation.jpg')`,
                }}
              />
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/menu">
              <button
                className="font-semibold px-10 py-4 rounded-full text-lg hover:scale-105 transition-transform"
                style={{ backgroundColor: "rgb(227, 192, 134)", color: "rgb(24, 25, 27)" }}
              >
                View All Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Meet Our Chefs Section */}
      <section className="py-32" style={{ backgroundColor: "rgb(36, 37, 39)" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
              OUR TEAM
            </p>
            <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
              Meet Our <span style={{ color: "rgb(227, 192, 134)" }}>Master Chefs</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Chef Marcus Laurent", title: "Executive Chef" },
              { name: "Chef Isabella Rodriguez", title: "Pastry Chef" },
              { name: "Chef James Thompson", title: "Sous Chef" },
              { name: "Chef Marie Dubois", title: "Wine Sommelier" },
            ].map((chef, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <img
                    src={`/chef-${index + 1}.jpg`}
                    alt={chef.name}
                    className="rounded-lg shadow-2xl mx-auto w-full h-80 object-cover transform transition-all duration-700 hover:scale-105"
                  />
                </div>
                <h4 className="font-serif text-xl font-bold mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                  {chef.name}
                </h4>
                <p className="text-gray-400">{chef.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-32 relative">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('/elegant-restaurant-interior.png')`,
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
                REVIEWS
              </p>
              <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8">
                Exceptional <span style={{ color: "rgb(227, 192, 134)" }}>Experiences</span>
              </h3>
              <div className="space-y-8">
                <div className="bg-black/80 p-6 rounded-lg backdrop-blur-sm border border-amber-900/30">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" style={{ color: "rgb(227, 192, 134)" }} />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">
                    "The most incredible dining experience I've ever had. The attention to detail is extraordinary."
                  </p>
                  <p className="font-semibold" style={{ color: "rgb(227, 192, 134)" }}>
                    — Robert Anderson
                  </p>
                </div>
                <div className="bg-black/80 p-6 rounded-lg backdrop-blur-sm border border-amber-900/30">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" style={{ color: "rgb(227, 192, 134)" }} />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">
                    "Perfect for special occasions. The ambiance and food quality are unmatched."
                  </p>
                  <p className="font-semibold" style={{ color: "rgb(227, 192, 134)" }}>
                    — Lisa Martinez
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div
                className="h-full bg-fixed bg-cover bg-center min-h-[600px] rounded-lg"
                style={{
                  backgroundImage: `url('/happy-customers-dining-in-elegant-restaurant.jpg')`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* We Are Open Section */}
      <section id="contact" className="py-32" style={{ backgroundColor: "rgb(24, 25, 27)" }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
              VISIT US
            </p>
            <h3 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
              We Are <span style={{ color: "rgb(227, 192, 134)" }}>Open</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div
              className="text-center p-8 rounded-lg border"
              style={{ backgroundColor: "rgb(36, 37, 39)", borderColor: "rgba(71, 53, 41, 0.3)" }}
            >
              <MapPin className="w-12 h-12 mx-auto mb-4" style={{ color: "rgb(227, 192, 134)" }} />
              <h4 className="font-serif text-xl font-bold mb-4" style={{ color: "rgb(227, 192, 134)" }}>
                Location
              </h4>
              <p className="text-gray-300">
                123 Luxury Avenue
                <br />
                Downtown District
                <br />
                New York, NY 10001
              </p>
            </div>
            <div
              className="text-center p-8 rounded-lg border"
              style={{ backgroundColor: "rgb(36, 37, 39)", borderColor: "rgba(71, 53, 41, 0.3)" }}
            >
              <Clock className="w-12 h-12 mx-auto mb-4" style={{ color: "rgb(227, 192, 134)" }} />
              <h4 className="font-serif text-xl font-bold mb-4" style={{ color: "rgb(227, 192, 134)" }}>
                Hours
              </h4>
              <p className="text-gray-300">
                Monday - Thursday: 5:00 PM - 10:00 PM
                <br />
                Friday - Saturday: 5:00 PM - 11:00 PM
                <br />
                Sunday: 4:00 PM - 9:00 PM
              </p>
            </div>
            <div
              className="text-center p-8 rounded-lg border"
              style={{ backgroundColor: "rgb(36, 37, 39)", borderColor: "rgba(71, 53, 41, 0.3)" }}
            >
              <Phone className="w-12 h-12 mx-auto mb-4" style={{ color: "rgb(227, 192, 134)" }} />
              <h4 className="font-serif text-xl font-bold mb-4" style={{ color: "rgb(227, 192, 134)" }}>
                Contact
              </h4>
              <p className="text-gray-300">
                Phone: (555) 123-4567
                <br />
                Email: info@baresto.com
                <br />
                Reservations: book@baresto.com
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/booking">
              <button
                className="font-semibold px-10 py-4 rounded-full text-lg hover:scale-105 transition-transform mr-4"
                style={{ backgroundColor: "rgb(227, 192, 134)", color: "rgb(24, 25, 27)" }}
              >
                Make Reservation
              </button>
            </Link>
            <Link href="/menu">
              <button
                className="border font-semibold px-10 py-4 rounded-full text-lg hover:scale-105 transition-colors"
                style={{ borderColor: "rgb(227, 192, 134)", color: "rgb(227, 192, 134)" }}
              >
                View Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-16 border-t"
        style={{ backgroundColor: "rgb(36, 37, 39)", borderColor: "rgba(71, 53, 41, 0.3)" }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex flex-col items-center mb-8">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: "rgb(227, 192, 134)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgb(24, 25, 27)" }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "rgb(227, 192, 134)" }}></div>
                </div>
              </div>
              <h1 className="font-serif text-3xl font-bold" style={{ color: "rgb(227, 192, 134)" }}>
                Baresto
              </h1>
            </div>
            <p className="text-gray-400 mb-8 text-lg">Experience Flavorful Creations</p>
            <div className="flex justify-center space-x-8 mb-8">
              <a href="#" className="text-gray-400 transition-colors" style={{ color: "rgb(227, 192, 134)" }}>
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 transition-colors" style={{ color: "rgb(227, 192, 134)" }}>
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 transition-colors" style={{ color: "rgb(227, 192, 134)" }}>
                Careers
              </a>
            </div>
            <p className="text-gray-500 text-sm">© 2024 Baresto. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
