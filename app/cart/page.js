"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Plus, Minus, Trash2, ShoppingCart, MessageCircle, Home, Store, MapPin, Clock, Loader } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const [cart, setCart] = useState([])
  const [customerInfo, setCustomerInfo] = useState({ name: "", phone: "" })
  const [orderType, setOrderType] = useState("delivery") // "delivery" or "pickup"
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Load data from localStorage with 2 second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedCart = localStorage.getItem("hiraz-cart")
      const savedCustomer = localStorage.getItem("hiraz-customer")
      
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
      if (savedCustomer) {
        setCustomerInfo(JSON.parse(savedCustomer))
      }
      
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // Update item quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId)
      return
    }

    const updated = cart.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    setCart(updated)
    localStorage.setItem("hiraz-cart", JSON.stringify(updated))
  }

  // Remove item from cart
  const removeItem = (itemId) => {
    const updated = cart.filter((item) => item.id !== itemId)
    setCart(updated)
    localStorage.setItem("hiraz-cart", JSON.stringify(updated))
  }

  // Clear entire cart
  const clearCart = () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      setCart([])
      localStorage.removeItem("hiraz-cart")
    }
  }

  // Calculate totals
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const deliveryFee = orderType === "delivery" ? 2.99 : 0
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + deliveryFee + tax

  // Handle WhatsApp order
  const handleWhatsAppOrder = () => {
    if (orderType === "delivery" && !address.trim()) {
      alert("Please enter your delivery address")
      return
    }

    setIsSubmitting(true)

    const orderDetails = cart
      .map((item) => `${item.quantity}x ${item.name} - ₹${(item.price * item.quantity).toFixed(2)}`)
      .join("\n")

    const deliveryInfo = orderType === "delivery" 
      ? `📍 *Delivery Address:*\n${address}\n\n`
      : `🏪 *Pickup Order* - Customer will collect from store\n\n`

    const message = `🍕 *New Order from Hiraz Website*

*Customer Details:*
Name: ${customerInfo.name}
Phone: ${customerInfo.phone}

*Order Type:* ${orderType === "delivery" ? "🚚 Home Delivery" : "🏪 Store Pickup"}
${deliveryInfo}*Order Details:*
${orderDetails}

*Order Summary:*
Subtotal: ₹${subtotal.toFixed(2)}${orderType === "delivery" ? `\nDelivery Fee: ₹${deliveryFee.toFixed(2)}` : ""}
Tax (10%): ₹${tax.toFixed(2)}
*Total: ₹${total.toFixed(2)}*

${notes ? `*Special Notes:*\n${notes}\n\n` : ""}Expected ${orderType === "delivery" ? "Delivery" : "Pickup"} Time: 30-45 minutes

Please confirm this order. Thank you! 🙏`

    // Replace with your actual WhatsApp number (include country code without +)
    const whatsappNumber = "9055209244" // Replace with actual number like "919876543210"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    
    window.open(whatsappUrl, "_blank")

    // Clear cart and data after successful order
    setTimeout(() => {
      localStorage.removeItem("hiraz-cart")
      localStorage.removeItem("hiraz-customer")
      setCart([])
      setIsSubmitting(false)
      alert(`Order sent! We'll contact you soon on WhatsApp to confirm your ${orderType === "delivery" ? "delivery" : "pickup"}.`)
      window.location.href = "/menu" // Redirect back to menu
    }, 1000)
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/menu" className="flex items-center space-x-2 text-gray-800 hover:text-red-600 transition-colors cursor-pointer">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Menu</span>
              </Link>
              <div className="w-24"></div>
            </div>
          </div>
        </header>

        {/* Page Title */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Your Cart</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Review your selected items and proceed to checkout
            </p>
          </div>
        </div>

        {/* Loading Spinner */}
        <div className="flex items-center justify-center py-24">
          <div className="flex flex-col items-center space-y-4">
            <Loader className="w-12 h-12 text-red-600 animate-spin" />
            <p className="text-gray-600 font-medium">Loading your cart...</p>
          </div>
        </div>
      </div>
    )
  }

  // Empty cart state
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/menu" className="flex items-center space-x-2 text-gray-800 hover:text-red-600 transition-colors cursor-pointer">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Menu</span>
              </Link>
              <div className="w-24"></div>
            </div>
          </div>
        </header>

        {/* Page Title */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Your Cart</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Review your selected items and proceed to checkout
            </p>
          </div>
        </div>

        {/* Empty Cart Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Add some delicious items from our menu to get started!
            </p>
            <Link href="/menu">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-medium cursor-pointer">
                Browse Our Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/menu" className="flex items-center space-x-2 text-gray-800 hover:text-red-600 transition-colors cursor-pointer">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Menu</span>
            </Link>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={clearCart}
              className="border-red-300 text-red-600 hover:bg-red-50 hover:border-red-500 cursor-pointer"
            >
              Clear Cart
            </Button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center py-12">
          <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Your Cart</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Review your selected items and proceed to checkout
          </p>
        </div>
      </div>

      {/* Cart Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-serif text-xl font-bold text-gray-900 mb-4">Order Items ({cart.length})</h2>

            {cart.map((item) => (
              <Card key={item.id} className="shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full sm:w-16 h-32 sm:h-16 object-cover rounded-lg shadow-sm"
                    />

                    <div className="flex-1 w-full">
                      <h3 className="font-serif text-lg font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2 mb-2">{item.description}</p>
                      <div className="flex items-center space-x-2 mb-2">
                        {item.vegetarian && (
                          <Badge className="bg-green-500 text-white hover:bg-green-600 text-xs">Veg</Badge>
                        )}
                        {item.popular && (
                          <Badge className="bg-red-600 text-white hover:bg-red-700 text-xs">Popular</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">₹{item.price.toFixed(2)} each</p>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto space-x-4">
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 p-0 border-red-300 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="font-semibold min-w-[2.5rem] text-center text-gray-900">{item.quantity}</span>
                        <Button
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 p-0 bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>

                      <div className="text-right flex items-center space-x-3">
                        <div>
                          <p className="font-bold text-lg text-red-600">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeItem(item.id)}
                          className="h-8 w-8 p-0 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="mt-6">
              <Link href="/menu">
                <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50 hover:border-red-500 cursor-pointer">
                  <Plus className="w-4 h-4 mr-2" />
                  Add More Items
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Options & Summary */}
          <div className="space-y-6">
            {/* Customer Info Display */}
            <Card className="shadow-sm bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-gray-900">Customer Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-gray-900 text-sm sm:text-base"><span className="font-medium">Name:</span> {customerInfo.name}</p>
                  <p className="text-gray-900 text-sm sm:text-base"><span className="font-medium">Phone:</span> {customerInfo.phone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Options */}
            <Card className="shadow-sm bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-gray-900">Order Type</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={orderType} onValueChange={setOrderType}>
                  <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-red-300 transition-colors cursor-pointer">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <div className="flex items-center space-x-2 flex-1">
                      <Home className="w-5 h-5 text-red-600" />
                      <div>
                        <Label htmlFor="delivery" className="font-medium text-gray-900 cursor-pointer text-sm sm:text-base">Home Delivery</Label>
                        <p className="text-xs sm:text-sm text-gray-500">30-45 mins • ₹2.99 delivery fee</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-red-300 transition-colors cursor-pointer">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <div className="flex items-center space-x-2 flex-1">
                      <Store className="w-5 h-5 text-red-600" />
                      <div>
                        <Label htmlFor="pickup" className="font-medium text-gray-900 cursor-pointer text-sm sm:text-base">Store Pickup</Label>
                        <p className="text-xs sm:text-sm text-gray-500">20-30 mins • No delivery fee</p>
                      </div>
                    </div>
                  </div>
                </RadioGroup>

                {/* Address Input for Delivery */}
                {orderType === "delivery" && (
                  <div className="mt-4">
                    <Label htmlFor="address" className="text-sm font-medium text-gray-700 flex items-center mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      Delivery Address <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your complete delivery address with landmark..."
                      rows={3}
                      className="border-gray-300 focus:border-red-500 focus:ring-red-500 text-sm"
                      required
                    />
                  </div>
                )}

                {/* Special Notes */}
                <div>
                  <Label htmlFor="notes" className="text-sm font-medium text-gray-700 mb-2 block">
                    Special Instructions (Optional)
                  </Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requests or dietary requirements..."
                    rows={2}
                    className="border-gray-300 focus:border-red-500 focus:ring-red-500 text-sm"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="shadow-sm bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-gray-900 flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                  <span>Items ({cart.reduce((total, item) => total + item.quantity, 0)})</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                
                {orderType === "delivery" && (
                  <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                  <span>Tax (10%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between font-bold text-lg sm:text-xl">
                    <span className="text-gray-900">Total</span>
                    <span className="text-red-600">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">
                      Expected {orderType === "delivery" ? "Delivery" : "Pickup"}: 
                      {orderType === "delivery" ? " 30-45 mins" : " 20-30 mins"}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleWhatsAppOrder}
                  disabled={isSubmitting || (orderType === "delivery" && !address.trim())}
                  className="w-full bg-green-600 hover:bg-green-700 text-white mt-6 py-3 rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-sm sm:text-base"
                  size="lg"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {isSubmitting ? "Sending Order..." : "Order via WhatsApp"}
                </Button>

                <p className="text-xs text-gray-500 text-center leading-relaxed">
                  Your order will be sent via WhatsApp for confirmation. 
                  We'll contact you within 5-10 minutes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
