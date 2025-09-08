"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, Award, Heart, Clock } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: "Passion for Quality",
      description: "Every dish is crafted with love and attention to detail, using only the finest ingredients.",
    },
    {
      icon: <Users className="w-8 h-8 text-red-600" />,
      title: "Community First",
      description: "We believe in bringing people together through exceptional food and warm hospitality.",
    },
    {
      icon: <Award className="w-8 h-8 text-red-600" />,
      title: "Excellence Always",
      description: "We never compromise on quality, constantly striving to exceed your expectations.",
    },
    {
      icon: <Clock className="w-8 h-8 text-red-600" />,
      title: "Fresh Daily",
      description: "Our ingredients are sourced fresh daily, ensuring every bite is at its peak flavor.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 text-gray-800 hover:text-red-600 transition-colors cursor-pointer">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center py-12">
          <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover our journey, values, and passion for bringing you authentic flavors
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="w-16 h-1 mx-auto lg:mx-0 mb-4 bg-red-500"></div>
              <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
                Our Story
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                A Journey of <span className="text-red-600">Flavor</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded in 2018, Hiraz began as a dream to bring authentic Mediterranean and Italian flavors to our
                community. What started as a small family kitchen has grown into a beloved destination for food lovers
                seeking quality, authenticity, and warmth.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The name "Hiraz" comes from the ancient Persian city known for its rich culinary traditions and
                vibrant spice markets. Our founder, Ahmed Hassan, grew up surrounded by these flavors and wanted to
                share this heritage with the world.
              </p>
              <Link href="/menu">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full cursor-pointer">
                  Explore Our Menu
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="/restaurant-interior-warm-lighting.png"
                alt="Restaurant Interior"
                className="w-full h-auto rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src="/traditional-pizza-oven.png"
                alt="Traditional Pizza Oven"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-1 mb-4 bg-red-500"></div>
              <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
                Our Heritage
              </p>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Tradition Meets Innovation
              </h3>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Every recipe in our kitchen tells a story - from our grandmother's secret pizza dough recipe passed
                  down through generations, to our innovative fusion dishes that celebrate both tradition and
                  creativity.
                </p>
                <p>
                  We use traditional wood-fired ovens and time-honored techniques, while embracing modern culinary
                  innovations to create dishes that honor our heritage while delighting contemporary palates.
                </p>
                <p>
                  Today, we continue to honor these traditions while embracing fresh, local ingredients and modern
                  techniques to create an unforgettable dining experience for every guest who walks through our doors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
            <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
              Our Values
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Drives Us</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Our commitment to excellence goes beyond just great food. These core values guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border border-gray-200"
              >
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">{value.icon}</div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
          <p className="text-lg tracking-widest text-gray-600 uppercase font-serif mb-3">
            Our Mission
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Creating Memorable Experiences
          </h2>
          <div className="bg-white rounded-xl p-8 md:p-12 shadow-lg">
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              "At Hiraz, we're not just serving food – we're creating experiences, building connections, and sharing 
              the rich tapestry of Mediterranean culture through every dish we prepare."
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is to provide an authentic culinary journey that brings families and friends together, 
              celebrating the joy of sharing good food in a warm, welcoming atmosphere that feels like home.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Experience Our Story</h2>
          <p className="text-xl mb-8 text-white/90 leading-relaxed">
            Come taste the passion, tradition, and innovation that makes Hiraz special
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 text-lg cursor-pointer">
                View Our Menu
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-red-600 bg-transparent px-8 py-3 rounded-full font-medium transition-all duration-300 text-lg cursor-pointer"
              >
                Visit Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
