"use client"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function MenuPage() {
  const menuSections = [
    {
      title: "Main Dishes",
      items: [
        {
          name: "Wagyu Beef Tenderloin",
          price: "$85",
          description: "Premium wagyu with truffle sauce and seasonal vegetables",
        },
        { name: "Lobster Thermidor", price: "$65", description: "Fresh lobster in rich cream sauce with herbs" },
        {
          name: "Duck Confit",
          price: "$55",
          description: "Slow-cooked duck with cherry gastrique and roasted potatoes",
        },
        { name: "Truffle Risotto", price: "$45", description: "Creamy arborio rice with black truffle and parmesan" },
        { name: "Grilled Salmon", price: "$42", description: "Atlantic salmon with lemon butter and asparagus" },
        { name: "Lamb Rack", price: "$68", description: "Herb-crusted lamb with rosemary jus and garlic mash" },
      ],
      image: "/luxury-main-course-presentation.jpg",
    },
    {
      title: "Snacks",
      items: [
        { name: "Truffle Arancini", price: "$18", description: "Crispy risotto balls with truffle oil and parmesan" },
        { name: "Oysters Rockefeller", price: "$24", description: "Fresh oysters with spinach and herb butter" },
        { name: "Foie Gras Terrine", price: "$32", description: "Silky foie gras with brioche and fig compote" },
        { name: "Tuna Tartare", price: "$22", description: "Fresh tuna with avocado and citrus dressing" },
        { name: "Cheese Board", price: "$28", description: "Selection of artisan cheeses with honey and nuts" },
        { name: "Charcuterie Platter", price: "$26", description: "Cured meats with pickles and mustard" },
      ],
      image: "/elegant-appetizer-selection.jpg",
    },
    {
      title: "Coffee",
      items: [
        { name: "Espresso Romano", price: "$8", description: "Classic Italian espresso with lemon twist" },
        {
          name: "Baresto Signature Blend",
          price: "$12",
          description: "Our house special coffee blend with notes of chocolate",
        },
        { name: "Cappuccino Royale", price: "$14", description: "Premium cappuccino with gold leaf garnish" },
        { name: "Cold Brew Reserve", price: "$10", description: "Slow-steeped cold brew with vanilla cream" },
        { name: "Affogato", price: "$16", description: "Vanilla gelato drowned in hot espresso" },
        { name: "Turkish Coffee", price: "$11", description: "Traditional Turkish coffee with cardamom" },
      ],
      image: "/premium-coffee-service-luxury.jpg",
    },
    {
      title: "Non Coffee",
      items: [
        {
          name: "Vintage Wine Selection",
          price: "$25-150",
          description: "Curated wines from renowned vineyards worldwide",
        },
        { name: "Artisan Cocktails", price: "$18", description: "Handcrafted cocktails with premium spirits" },
        { name: "Premium Tea Collection", price: "$10", description: "Finest teas from around the world" },
        { name: "Fresh Juice Blends", price: "$12", description: "Seasonal fruit juices and smoothies" },
        { name: "Sparkling Water", price: "$8", description: "Premium mineral water with citrus garnish" },
        { name: "Hot Chocolate Deluxe", price: "$14", description: "Rich Belgian chocolate with whipped cream" },
      ],
      image: "/luxury-beverage-collection.jpg",
    },
  ]

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "rgb(36, 37, 39)" }}>
      {/* Header */}
      <header className="py-6" style={{ backgroundColor: "rgb(71, 53, 41)" }}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 text-white hover:opacity-80 transition-opacity">
              <ArrowLeft size={20} style={{ color: "rgb(227, 192, 134)" }} />
              <span style={{ color: "rgb(227, 192, 134)" }}>Back to Home</span>
            </Link>
            <div className="flex flex-col items-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-1"
                style={{ backgroundColor: "rgb(227, 192, 134)" }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgb(24, 25, 27)" }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "rgb(227, 192, 134)" }}></div>
                </div>
              </div>
              <h1 className="font-serif text-2xl font-bold" style={{ color: "rgb(227, 192, 134)" }}>
                Baresto
              </h1>
            </div>
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Menu Title */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "rgb(227, 192, 134)" }}>
            COMPLETE MENU
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-bold mb-8" style={{ color: "rgb(255, 255, 255)" }}>
            Our Full <span style={{ color: "rgb(227, 192, 134)" }}>Collection</span>
          </h2>
        </div>
      </section>

      {/* Menu Sections with Chessboard Layout */}
      <section className="pb-16">
        <div className="container mx-auto px-6">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="grid lg:grid-cols-2 gap-0 mb-0">
              {/* Content */}
              <div
                className={`p-12 flex flex-col justify-center ${sectionIndex % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
                style={{ backgroundColor: "rgb(36, 37, 39)" }}
              >
                <h3 className="font-serif text-4xl font-bold mb-8" style={{ color: "rgb(227, 192, 134)" }}>
                  {section.title}
                </h3>
                <div className="space-y-6">
                  {section.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex justify-between items-start border-b pb-4"
                      style={{ borderColor: "rgba(227, 192, 134, 0.2)" }}
                    >
                      <div className="flex-1">
                        <h4 className="font-serif text-lg font-semibold mb-1" style={{ color: "rgb(255, 255, 255)" }}>
                          {item.name}
                        </h4>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                      <span className="font-bold text-lg ml-4" style={{ color: "rgb(227, 192, 134)" }}>
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image with fixed scroll effect */}
              <div className={`${sectionIndex % 2 === 1 ? "lg:order-1" : "lg:order-2"} relative`}>
                <div
                  className="w-full h-full bg-fixed bg-cover bg-center min-h-[600px]"
                  style={{
                    backgroundImage: `url(${section.image})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16" style={{ backgroundColor: "rgb(36, 37, 39)" }}>
        <div className="container mx-auto px-6 text-center">
          <h3 className="font-serif text-3xl font-bold mb-6" style={{ color: "rgb(255, 255, 255)" }}>
            Ready to <span style={{ color: "rgb(227, 192, 134)" }}>Experience</span> Excellence?
          </h3>
          <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
            Reserve your table today and embark on a culinary journey that will awaken your senses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="font-semibold px-10 py-4 rounded-full text-lg hover:scale-105 transition-transform"
              style={{ backgroundColor: "rgb(227, 192, 134)", color: "rgb(24, 25, 27)" }}
            >
              Make Reservation
            </button>
            <Link href="/">
              <button
                className="border font-semibold px-10 py-4 rounded-full text-lg hover:scale-105 transition-colors"
                style={{ borderColor: "rgb(227, 192, 134)", color: "rgb(227, 192, 134)" }}
              >
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
