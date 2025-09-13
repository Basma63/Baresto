"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function BookingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "1-4",
    message: "",
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking submitted:", formData)
    // Handle form submission here
    alert("Reservation request submitted successfully!")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "rgb(24, 25, 27)" }}>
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
              <Link href="/">
                <button
                  className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                  style={{ color: "rgb(227, 192, 134)" }}
                >
                  Home
                </button>
              </Link>
              <Link href="/menu">
                <button
                  className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                  style={{ color: "rgb(227, 192, 134)" }}
                >
                  Menu
                </button>
              </Link>
              <button
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Booking
              </button>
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
                  EST 2008
                </p>
              )}
            </div>

            {/* Right Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              <button
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                About
              </button>
              <button
                className="nav-link text-white transition-colors text-sm tracking-wider uppercase"
                style={{ color: "rgb(227, 192, 134)" }}
              >
                Blog
              </button>
              <button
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
        </nav>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/luxury-restaurant-dining-room-elegant-interior.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />

        <div className="text-center z-10 px-6 max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
            MAKE A
          </p>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
            Reservation
          </h1>
          <div className="flex items-center justify-center space-x-2 text-sm" style={{ color: "rgb(227, 192, 134)" }}>
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Booking</span>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-32" style={{ backgroundColor: "rgb(36, 37, 39)" }}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Content */}
            <div>
              <h2 className="font-serif text-4xl font-bold mb-6" style={{ color: "rgb(255, 255, 255)" }}>
                Booking now!
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Simply select your desired date, time, and party size, and leave the rest to us. Get ready to indulge in
                exquisite flavors, impeccable service, and unforgettable moments as you embark on a culinary journey
                like no other.
              </p>
            </div>

            {/* Right Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                      Select Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white"
                      style={{
                        backgroundColor: "rgb(24, 25, 27)",
                        borderColor: "rgb(227, 192, 134)",
                        border: "1px solid rgb(227, 192, 134)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                      Select Time
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white"
                      style={{
                        backgroundColor: "rgb(24, 25, 27)",
                        borderColor: "rgb(227, 192, 134)",
                        border: "1px solid rgb(227, 192, 134)",
                      }}
                    >
                      <option value="">Select time</option>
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

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "rgb(227, 192, 134)" }}>
                      How Many Guests?
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white"
                      style={{
                        backgroundColor: "rgb(24, 25, 27)",
                        borderColor: "rgb(227, 192, 134)",
                        border: "1px solid rgb(227, 192, 134)",
                      }}
                    >
                      <option value="1-4">1 - 4</option>
                      <option value="5-8">5 - 8</option>
                      <option value="9-12">9 - 12</option>
                      <option value="13+">13+</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium" style={{ color: "rgb(227, 192, 134)" }}>
                    Enter your details
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white placeholder-gray-400"
                      style={{
                        backgroundColor: "rgb(24, 25, 27)",
                        borderColor: "rgb(227, 192, 134)",
                        border: "1px solid rgb(227, 192, 134)",
                      }}
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white placeholder-gray-400"
                      style={{
                        backgroundColor: "rgb(24, 25, 27)",
                        borderColor: "rgb(227, 192, 134)",
                        border: "1px solid rgb(227, 192, 134)",
                      }}
                    />
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your Phone"
                    required
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white placeholder-gray-400"
                    style={{
                      backgroundColor: "rgb(24, 25, 27)",
                      borderColor: "rgb(227, 192, 134)",
                      border: "1px solid rgb(227, 192, 134)",
                    }}
                  />

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 text-white placeholder-gray-400 resize-none"
                    style={{
                      backgroundColor: "rgb(24, 25, 27)",
                      borderColor: "rgb(227, 192, 134)",
                      border: "1px solid rgb(227, 192, 134)",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-md font-semibold text-lg transition-all hover:scale-105"
                  style={{
                    backgroundColor: "rgb(227, 192, 134)",
                    color: "rgb(24, 25, 27)",
                  }}
                >
                  Submit Form
                </button>
              </form>
            </div>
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
