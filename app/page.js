"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Menu,
  X,
  Clock,
  MapPin,
  Phone,
  Mail,
  Star,
  ChefHat,
  Utensils,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  // Handle scroll for navbar background
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  const defaultFeatures = [
    {
      icon: "https://tastyc.bslthemes.com/wp-content/uploads/2021/04/icon-serv-1-256x256.png",
      title: "Menu for Every Taste",
      description: "A wide variety of dishes to satisfy all cravings and preferences.",
    },
    {
      icon: "https://tastyc.bslthemes.com/wp-content/uploads/2021/04/icon-serv-2-256x256.png",
      title: "Fresh Ingredients Always",
      description: "We use only the freshest ingredients to bring you quality in every bite.",
    },
    {
      icon: "https://tastyc.bslthemes.com/wp-content/uploads/2021/04/icon-serv-3-256x256.png",
      title: "Skilled & Passionate Chefs",
      description: "Our experienced chefs craft each meal with care, flavor, and creativity.",
    },
  ]

  const testimonials = [
    {
      name: "Sami Jan",
      text: "Absolutely loved the food and ambiance. Everything was served fresh and tasted fantastic. Highly recommend for a cozy and satisfying dining experience.",
      rating: 5,
      image: "https://avatar.iran.liara.run/public/boy?username=Sami",
    },
    {
      name: "Sarah Ahmed",
      text: "The pizza was incredible! Authentic flavors and the perfect crust. The staff was friendly and the atmosphere was perfect for a family dinner.",
      rating: 5,
      image: "https://avatar.iran.liara.run/public/girl?username=Sarah",
    },
    {
      name: "Omar Hassan",
      text: "Best pizza in town! Fresh ingredients, great service, and reasonable prices. Will definitely be coming back with friends.",
      rating: 5,
      image: "https://avatar.iran.liara.run/public/boy?username=Omar",
    },
  ]

  const galleryImages = [
    "/1.png",
    "/3.png",
    "/4.png",
    "/5.png",
    "/6.png",
    "/2.png",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrollY > 50 
            ? "bg-white/98 backdrop-blur-lg shadow-lg border-b border-gray-100" 
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img
                src="/logo.png"
                alt="Hiraz Logo"
                className="h-28 w-28 mt-5 mb-2"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-all duration-300 ${
                    scrollY > 50 
                      ? "text-gray-800 hover:text-red-600" 
                      : "text-white hover:text-red-400"
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <Link href="/cart">
                <Button className="bg-red-600 hover:bg-red-700 text-white border-0 px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer">
                  Order Now
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden mt-3 mr-2">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className={`relative w-6 h-6 transition-colors duration-300 ${
                  scrollY > 50 ? "text-gray-800 hover:text-red-600" : "text-white hover:text-red-400"
                }`}
                aria-label="Toggle menu"
              >
                <span 
                  className={`absolute block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
                  }`}
                />
                <span 
                  className={`absolute block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span 
                  className={`absolute block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                    isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Full Width Mobile Navigation Overlay */}
       {isMenuOpen && (
  <div className="md:hidden fixed inset-0 z-[9999] bg-black bg-opacity-50">
    {/* Click outside to close */}
    <div 
      className="absolute inset-0" 
      onClick={() => setIsMenuOpen(false)}
    />
    
    {/* Full Screen Menu Panel */}
    <div className={`absolute inset-0 bg-white transform transition-transform duration-300 ease-in-out ${
      isMenuOpen ? 'translate-y-0' : '-translate-y-full'
    }`}>
      {/* Menu Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white relative z-10">
        <img
          src="/logo.png"
          alt="Hiraz Logo"
          className="h-20 w-20"
        />
        <button
          onClick={() => setIsMenuOpen(false)}
          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
          aria-label="Close menu"
        >
          <X className="h-8 w-8" />
        </button>
      </div>

      {/* Menu Content */}
      <div className="flex flex-col justify-center min-h-[calc(100vh-120px)] px-8 py-3 bg-white relative z-10">
        {/* Menu Items with Enhanced Stagger */}
        <div className="space-y-2 mb-12">
          {navigation.map((item, index) => (
            <a
              key={item.name}
              href={item.href}
              className={`block px-6 py-4 text-2xl font-serif font-bold text-gray-800 hover:text-red-600 hover:bg-red-50 hover:scale-105 rounded-xl transition-all duration-300 text-center transform ${
                isMenuOpen 
                  ? 'translate-y-0 opacity-100 translate-x-0' 
                  : 'translate-y-8 opacity-0 -translate-x-4'
              }`}
              style={{
                transitionDelay: isMenuOpen ? `${300 + (index * 100)}ms` : '0ms'
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
        
        {/* Order Button with Bounce Effect */}
        <div className={`mb-12 transform transition-all duration-300 ${
          isMenuOpen 
            ? 'translate-y-0 opacity-100 scale-100' 
            : 'translate-y-8 opacity-0 scale-95'
        }`}
        style={{
          transitionDelay: isMenuOpen ? `${300 + (navigation.length * 100)}ms` : '0ms'
        }}>
          <Link href="/cart">
            <Button 
              className="w-full bg-red-600 hover:bg-red-700 hover:scale-105 text-white py-6 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 text-xl cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            >
              Order Now
            </Button>
          </Link>
        </div>

        {/* Contact Info with Slide Up */}
        <div className={`transform transition-all duration-300 ${
          isMenuOpen 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-12 opacity-0'
        }`}
        style={{
          transitionDelay: isMenuOpen ? `${400 + (navigation.length * 100)}ms` : '0ms'
        }}>
          <div className="bg-gray-50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-gray-600">
                <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span className="text-center">123 Food Street, City</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-gray-600">
                <Phone className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-gray-600">
                <Clock className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span>Mon-Sat: 9AM-10PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/delicious-pizza-being-made-in-restaurant-kitchen.png"
            alt="Delicious Pizza"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 animate-fade-in">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Welcome to <span className="text-red-600">Hiraz</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            Authentic Pizzas & More - Where Every Bite Tells a Story
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-20 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 text-lg cursor-pointer">
                View Menu
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 bg-transparent px-20 py-3 rounded-full font-medium transition-all duration-300 text-lg cursor-pointer"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="w-16 h-1 mx-auto lg:mx-0 mb-4 bg-red-500"></div>
              <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
                About Us
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Story of Passion & Flavor
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                At Hiraz, we believe that great food brings people together. Since our founding, we've been dedicated
                to crafting authentic pizzas and Mediterranean dishes using only the freshest ingredients and
                time-honored recipes.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Our skilled chefs combine traditional techniques with modern innovation to create unforgettable dining
                experiences. Every dish is prepared with love, passion, and attention to detail.
              </p>
              <Link href="/about">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full cursor-pointer">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="/about.png"
                alt="Restaurant Interior"
                className="w-full h-96 rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-6">
              Why people choose us?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Trusted by food lovers for quality, taste, and a seamless ordering experience—every time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {defaultFeatures.map((feature, index) => (
              <div
                key={index}
                className="text-center"
              >
                <div className="mb-6 flex justify-center">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold font-serif text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Hours */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
          <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
            Working Hours
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-12">When We're Open</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <Card className="p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <h3 className="font-serif text-2xl font-bold mb-6 text-gray-900">MONDAY TO SATURDAY</h3>
                <div className="text-4xl font-bold mb-2 font-serif">
                  <span className="text-red-500">09</span>
                  <span className="text-gray-900"> : </span>
                  <span className="text-gray-900">00</span>
                </div>
                <div className="text-4xl font-bold font-serif">
                  <span className="text-red-500">22</span>
                  <span className="text-gray-900"> : </span>
                  <span className="text-gray-900">00</span>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <h3 className="font-serif text-2xl font-bold mb-6 text-gray-900">SUNDAY</h3>
                <div className="text-4xl font-bold mb-2 font-serif">
                  <span className="text-red-500">11</span>
                  <span className="text-gray-900"> : </span>
                  <span className="text-gray-900">00</span>
                </div>
                <div className="text-4xl font-bold mb-4 font-serif">
                  <span className="text-red-500">22</span>
                  <span className="text-gray-900"> : </span>
                  <span className="text-gray-900">00</span>
                </div>
                <Badge className="bg-green-500 text-white hover:bg-green-600">
                  Currently Open
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our Guests Say</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Real feedback from people who dined with us and loved their experience.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -top-4 right-8 text-6xl font-serif text-red-500">"</div>

            <div className="bg-white rounded-xl p-12 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Guest Feedback
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {testimonials[currentTestimonial].text}
              </p>
              <div className="border-t border-gray-200 pt-8">
                <div className="flex items-center">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <div className="flex text-yellow-400 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center mt-12 space-x-4">
              <button
                className="text-white p-3 rounded-full transition-all duration-300 bg-red-500 hover:bg-red-600 shadow-lg hover:shadow-xl"
                onClick={() => setCurrentTestimonial(currentTestimonial > 0 ? currentTestimonial - 1 : testimonials.length - 1)}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                className="text-white p-3 rounded-full transition-all duration-300 bg-red-500 hover:bg-red-600 shadow-lg hover:shadow-xl"
                onClick={() => setCurrentTestimonial(currentTestimonial < testimonials.length - 1 ? currentTestimonial + 1 : 0)}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-red-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
            <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
              Gallery
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Taste the Experience</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              A visual journey through our delicious dishes, warm atmosphere, and happy moments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-xl aspect-square shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-red-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Ready to Experience Hiraz?</h2>
          <p className="text-xl mb-8 text-white/90 leading-relaxed">
            Join us for an unforgettable dining experience. Order online or visit us today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 text-lg cursor-pointer">
                Order Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-red-600 bg-transparent px-8 py-3 rounded-full font-medium transition-all duration-300 text-lg cursor-pointer"
              >
                Visit Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <img
                src="/logo.png"
                alt="Hiraz Logo"
                className="h-12 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Authentic pizzas and Mediterranean cuisine crafted with passion and the finest ingredients. Experience
                the taste of tradition.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                  <span className="text-white font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                  <span className="text-white font-bold">@</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-gray-400 hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/menu" className="text-gray-400 hover:text-white transition-colors">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-gray-400 hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-gray-400 hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold mb-4">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">123 Food Street, City</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">info@hiraz.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">Mon-Sat: 9AM-10PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Hiraz Restaurant. All rights reserved. Made with ❤️ for food lovers.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out 0.3s both;
        }
      `}</style>
    </div>
  )
}
