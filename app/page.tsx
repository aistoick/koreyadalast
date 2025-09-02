import { Search, CreditCard, Scale, UtensilsCrossed, DollarSign, Home, Smartphone, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function HomePage() {
  const categories = [
    {
      icon: CreditCard,
      title: "Visa",
      description: "Visa applications, renewals, and immigration assistance",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Scale,
      title: "Law",
      description: "Visa applications, renewals, and immigration assistance",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: UtensilsCrossed,
      title: "Food",
      description: "Visa applications, renewals, and immigration assistance",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: DollarSign,
      title: "Money",
      description: "Visa applications, renewals, and immigration assistance",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Home,
      title: "Housing",
      description: "Visa applications, renewals, and immigration assistance",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: Smartphone,
      title: "SIM Cards",
      description: "Visa applications, renewals, and immigration assistance",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  const newsItems = [
    {
      title: "News visa type appers in Korea... E-7-Y Visa",
      date: "2025-01-01",
    },
    {
      title: "News visa type appers in Korea... E-7-Y Visa",
      date: "2025-01-01",
    },
    {
      title: "News visa type appers in Korea... E-7-Y Visa",
      date: "2025-01-01",
    },
    {
      title: "News visa type appers in Korea... E-7-Y Visa",
      date: "2025-01-01",
    },
  ]

  const articles = [
    {
      title: "Labor rights in Korea",
      description: "Rights of foreign workers working in Korea...",
      date: "2025-01-01",
    },
    {
      title: "Labor rights in Korea",
      description: "Rights of foreign workers working in Korea...",
      date: "2025-01-01",
    },
    {
      title: "Labor rights in Korea",
      description: "Rights of foreign workers working in Korea...",
      date: "2025-01-01",
    },
    {
      title: "Labor rights in Korea",
      description: "Rights of foreign workers working in Korea...",
      date: "2025-01-01",
    },
  ]

  const businesses = [
    {
      name: "Seul Immigiration Services",
      description:
        "Leading immigration consultancy with 15+ years of experience helping foreign workers navigate Korean visa processes",
      address: "101 Gangnam-daero, Seul",
      phone: "+82-2-2222-2222",
    },
    {
      name: "Seul Immigiration Services",
      description:
        "Leading immigration consultancy with 15+ years of experience helping foreign workers navigate Korean visa processes",
      address: "101 Gangnam-daero, Seul",
      phone: "+82-2-2222-2222",
    },
    {
      name: "Seul Immigiration Services",
      description:
        "Leading immigration consultancy with 15+ years of experience helping foreign workers navigate Korean visa processes",
      address: "101 Gangnam-daero, Seul",
      phone: "+82-2-2222-2222",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-pink-500">Koreyada</h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-[#4B84EE] hover:text-[#4B84EE] font-medium">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-[#4B84EE] font-medium">
                Categories
              </a>
              <a href="#" className="text-gray-700 hover:text-[#4B84EE] font-medium">
                News
              </a>
              <a href="#" className="text-gray-700 hover:text-[#4B84EE] font-medium">
                Articles
              </a>
              <a href="#" className="text-gray-700 hover:text-[#4B84EE] font-medium">
                Community
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-gray-600" />
                <span className="text-sm text-gray-600">English</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="text-[#4B84EE] border-[#4B84EE] hover:bg-[#4B84EE] hover:text-white bg-transparent"
              >
                Login
              </Button>
              <Button size="sm" className="bg-[#4B84EE] hover:bg-[#4B84EE]/90 text-white">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-balance">What do you want to know?</h2>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
           <Input
  type="text"
  placeholder="Search..."
  className="pl-4 pr-24 h-12 text-lg border-gray-300 rounded-full"
/>
              <Button
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#4B84EE] hover:bg-[#4B84EE]/90 text-white rounded-full px-4"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-[#4B84EE] mb-12 text-center">Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer text-center"
                >
                  <div
                    className={`mx-auto w-16 h-16 ${category.bgColor} rounded-lg flex items-center justify-center mb-4`}
                  >
                    <Icon className={`h-8 w-8 ${category.color}`} />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{category.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{category.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold">
              <span className="text-[#4B84EE]">Korea</span> <span className="text-gray-900">News</span>
            </h3>
            <Button variant="outline" className="text-gray-600 border-gray-300 bg-transparent">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="w-full h-40 bg-gray-200"></div>
                <div className="p-4">
                  <h4 className="text-[#4B84EE] font-medium mb-2 line-clamp-2">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold">
              <span className="text-[#4B84EE]">Latest</span> <span className="text-gray-900">Articles</span>
            </h3>
            <Button variant="outline" className="text-gray-600 border-gray-300 bg-transparent">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="w-full h-40 bg-gray-200"></div>
                <div className="p-4">
                  <h4 className="text-[#4B84EE] font-medium mb-2">{article.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{article.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">{article.date}</p>
                    <span className="text-[#4B84EE] text-sm font-medium">Read More →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold">
              <span className="text-[#4B84EE]">Featured</span> <span className="text-gray-900">Businesses</span>
            </h3>
            <Button variant="outline" className="text-gray-600 border-gray-300 bg-transparent">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.map((business, index) => (
              <div key={index} className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="w-full h-32 bg-gray-200 rounded-lg mb-4"></div>
                <h4 className="text-[#4B84EE] font-semibold text-lg mb-2">{business.name}</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{business.description}</p>
                <div className="space-y-1 text-sm text-gray-600 mb-4">
                  <p>{business.address}</p>
                  <p>{business.phone}</p>
                </div>
                <Button className="bg-[#4B84EE] hover:bg-[#4B84EE]/90 text-white text-sm">See All</Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
