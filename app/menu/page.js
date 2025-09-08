"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search, Heart, ShoppingCart, Plus, Minus, Star, ArrowLeft, User, Phone, Check } from "lucide-react"
import Link from "next/link"

// Static menu database
const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella cheese, basil leaves, olive oil",
    price: 18.99,
    category: "Pizza",
    image: "/placeholder-p2rkz.png",
    rating: 4.8,
    popular: true,
    vegetarian: true,
  },
  {
    id: 2,
    name: "Pepperoni Supreme",
    description: "Pepperoni, mozzarella cheese, tomato sauce, oregano",
    price: 22.99,
    category: "Pizza",
    image: "/pepperoni-pizza-with-cheese.png",
    rating: 4.9,
    popular: true,
    vegetarian: false,
  },
  {
    id: 3,
    name: "Mediterranean Delight",
    description: "Olives, feta cheese, tomatoes, red onions, oregano",
    price: 24.99,
    category: "Pizza",
    image: "/placeholder-t1upd.png",
    rating: 4.7,
    popular: false,
    vegetarian: true,
  },
  {
    id: 4,
    name: "BBQ Chicken",
    description: "Grilled chicken, BBQ sauce, red onions, cilantro",
    price: 26.99,
    category: "Pizza",
    image: "/placeholder-i1dvz.png",
    rating: 4.6,
    popular: true,
    vegetarian: false,
  },
  {
    id: 5,
    name: "Caesar Salad",
    description: "Romaine lettuce, parmesan cheese, croutons, caesar dressing",
    price: 12.99,
    category: "Salads",
    image: "/fresh-caesar-salad-with-parmesan.png",
    rating: 4.5,
    popular: false,
    vegetarian: true,
  },
  {
    id: 6,
    name: "Greek Salad",
    description: "Mixed greens, feta cheese, olives, tomatoes, cucumber",
    price: 14.99,
    category: "Salads",
    image: "/greek-salad-feta.png",
    rating: 4.4,
    popular: false,
    vegetarian: true,
  },
  {
    id: 7,
    name: "Chicken Wings",
    description: "Crispy wings with your choice of sauce",
    price: 16.99,
    category: "Appetizers",
    image: "/placeholder-l0ngm.png",
    rating: 4.7,
    popular: true,
    vegetarian: false,
  },
  {
    id: 8,
    name: "Garlic Bread",
    description: "Fresh baked bread with garlic butter and herbs",
    price: 8.99,
    category: "Appetizers",
    image: "/herbed-garlic-bread.png",
    rating: 4.3,
    popular: false,
    vegetarian: true,
  },
  {
    id: 9,
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee and mascarpone",
    price: 9.99,
    category: "Desserts",
    image: "/placeholder-1u13m.png",
    rating: 4.8,
    popular: true,
    vegetarian: true,
  },
  {
    id: 10,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center, vanilla ice cream",
    price: 11.99,
    category: "Desserts",
    image: "/chocolate-lava-cake.png",
    rating: 4.9,
    popular: true,
    vegetarian: true,
  },
]

const categories = ["All", "Pizza", "Salads", "Appetizers", "Desserts"]

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([])
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [sortBy, setSortBy] = useState("name")
  
  // Quick form states
  const [showQuickForm, setShowQuickForm] = useState(false)
  const [customerData, setCustomerData] = useState({ name: "", phone: "" })
  const [isCustomerSaved, setIsCustomerSaved] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    // Load favorites
    const savedFavorites = localStorage.getItem("hiraz-favorites")
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }

    // Load cart
    const savedCart = localStorage.getItem("hiraz-cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }

    // Load customer data
    const savedCustomer = localStorage.getItem("hiraz-customer")
    if (savedCustomer) {
      const customerInfo = JSON.parse(savedCustomer)
      if (customerInfo.name && customerInfo.phone) {
        setCustomerData(customerInfo)
        setIsCustomerSaved(true)
      }
    }
  }, [])

  // Save customer data
  const saveCustomerData = () => {
    if (!customerData.name.trim() || !customerData.phone.trim()) {
      alert("Please enter both name and phone number")
      return
    }
    localStorage.setItem("hiraz-customer", JSON.stringify(customerData))
    setIsCustomerSaved(true)
    setShowQuickForm(false)
  }

  // Filter and search logic
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesFavorites = !showFavoritesOnly || favorites.includes(item.id)

    return matchesSearch && matchesCategory && matchesFavorites
  })

  // Sort logic
  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "popular":
        return b.popular - a.popular
      default:
        return a.name.localeCompare(b.name)
    }
  })

  // Toggle favorite
  const toggleFavorite = (itemId) => {
    const updatedFavorites = favorites.includes(itemId) 
      ? favorites.filter((id) => id !== itemId) 
      : [...favorites, itemId]
    
    setFavorites(updatedFavorites)
    localStorage.setItem("hiraz-favorites", JSON.stringify(updatedFavorites))
  }

  // Add to cart
  const addToCart = (item) => {
    // Show quick form if customer data not saved
    if (!isCustomerSaved) {
      setShowQuickForm(true)
      return
    }

    const existingItem = cart.find((cartItem) => cartItem.id === item.id)
    let updatedCart

    if (existingItem) {
      updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
      )
    } else {
      updatedCart = [...cart, { ...item, quantity: 1 }]
    }

    setCart(updatedCart)
    localStorage.setItem("hiraz-cart", JSON.stringify(updatedCart))
  }

  // Remove from cart
  const removeFromCart = (itemId) => {
    const existingItem = cart.find((cartItem) => cartItem.id === itemId)
    let updatedCart

    if (existingItem && existingItem.quantity > 1) {
      updatedCart = cart.map((cartItem) =>
        cartItem.id === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem
      )
    } else {
      updatedCart = cart.filter((cartItem) => cartItem.id !== itemId)
    }

    setCart(updatedCart)
    localStorage.setItem("hiraz-cart", JSON.stringify(updatedCart))
  }

  const getItemQuantity = (itemId) => {
    const cartItem = cart.find((item) => item.id === itemId)
    return cartItem ? cartItem.quantity : 0
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  // Navigate to cart
  const navigateToCart = () => {
    window.location.href = "/cart"
  }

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

            <div className="flex items-center space-x-3">
              {/* Customer Info */}
           <div className="hidden sm:flex">
  {isCustomerSaved ? (
    <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full border border-green-200">
      <Check className="w-4 h-4 text-green-600" />
      <span className="text-sm font-medium text-green-700">{customerData.name}</span>
    </div>
  ) : (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setShowQuickForm(true)}
      className="border-blue-300 text-blue-600 hover:bg-blue-50 cursor-pointer"
    >
      <User className="w-4 h-4 mr-1" />
      Add Details
    </Button>
  )}
</div>


              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`border border-gray-300 hover:border-red-500 transition-colors cursor-pointer ${
                  showFavoritesOnly ? "bg-red-50 text-red-600 border-red-500" : "text-gray-700"
                }`}
              >
                <Heart className={`w-4 h-4 mr-2 ${showFavoritesOnly ? "fill-current text-red-600" : ""}`} />
                <span className="hidden sm:inline">Favorites</span> ({favorites.length})
              </Button>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={navigateToCart}
                className="relative border border-gray-300 hover:border-red-500 transition-colors text-gray-700 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Cart</span> ({getTotalItems()})
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-red-600 text-white hover:bg-red-700 text-xs px-1.5 py-0.5">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Customer Form Dialog */}
      <Dialog open={showQuickForm} onOpenChange={setShowQuickForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center font-serif text-xl text-gray-900">Quick Setup</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-gray-600 text-center text-sm">Enter your details to start ordering</p>
            
            <div className="space-y-3">
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Your Name"
                  value={customerData.name}
                  onChange={(e) => setCustomerData(prev => ({ ...prev, name: e.target.value }))}
                  className="pl-10 border-gray-300 focus:border-red-500 focus:ring-red-500"
                />
              </div>
              
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Phone Number"
                  value={customerData.phone}
                  onChange={(e) => setCustomerData(prev => ({ ...prev, phone: e.target.value }))}
                  className="pl-10 border-gray-300 focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>

            <Button 
              onClick={saveCustomerData}
              className="w-full bg-red-600 hover:bg-red-700 text-white cursor-pointer"
              disabled={!customerData.name.trim() || !customerData.phone.trim()}
            >
              Save & Start Ordering
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="text-center mb-12">
          <div className="w-16 h-1 mx-auto mb-4 bg-red-500"></div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Menu</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover our delicious selection of authentic pizzas, fresh salads, and Mediterranean delights
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-red-500 focus:ring-red-500"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:border-red-500 focus:ring-red-500 cursor-pointer"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category 
                  ? "bg-red-600 hover:bg-red-700 text-white cursor-pointer" 
                  : "border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-600 cursor-pointer"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedItems.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border border-gray-200 h-full flex flex-col"
            >
              <div className="relative">
                <img 
                  src={item.image || "/placeholder.svg"} 
                  alt={item.name} 
                  className="w-full h-48 object-cover" 
                />
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {item.popular && (
                    <Badge className="bg-red-600 text-white hover:bg-red-700 text-xs">Popular</Badge>
                  )}
                  {item.vegetarian && (
                    <Badge className="bg-green-500 text-white hover:bg-green-600 text-xs">Vegetarian</Badge>
                  )}
                </div>
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-2 right-2 p-2 bg-white/90 rounded-full hover:bg-white transition-colors shadow-sm cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                  />
                </button>
              </div>

              <CardContent className="p-4 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-serif text-lg font-bold text-gray-900 line-clamp-1">{item.name}</h3>
                  <div className="flex items-center space-x-1 ml-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{item.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">{item.description}</p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="font-bold text-xl text-red-600">₹{item.price.toFixed(2)}</span>

                  <div className="flex items-center space-x-2">
                    {getItemQuantity(item.id) > 0 ? (
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => removeFromCart(item.id)}
                          className="h-8 w-8 p-0 border-red-300 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="font-semibold min-w-[2rem] text-center text-gray-900">{getItemQuantity(item.id)}</span>
                        <Button 
                          size="sm" 
                          onClick={() => addToCart(item)} 
                          className="h-8 w-8 p-0 bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        onClick={() => addToCart(item)} 
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 cursor-pointer"
                      >
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedItems.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          </div>
        )}

        {/* Cart Summary (Fixed Bottom) */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white p-4 shadow-lg z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="font-semibold">
                  {getTotalItems()} items • ₹{cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
                </span>
              </div>
              <Button 
                onClick={navigateToCart}
                variant="secondary" 
                size="lg" 
                className="bg-white text-red-600 hover:bg-gray-100 font-semibold cursor-pointer"
              >
                View Cart & Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
