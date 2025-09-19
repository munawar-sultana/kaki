"use client";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      {/* Hero Section */}
      <header className="relative bg-[url('/coffee.jpg')] bg-cover bg-center h-[60vh] flex items-center justify-center">
        <div className="bg-black/50 absolute inset-0" />
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl font-bold">CoffeeSharp</h1>
          <p className="mt-4 text-lg">تازہ کافی، آسان آرڈر</p>
        </div>
      </header>

      {/* Home Section with Image */}
      <section id="home" className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">خوش آمدید</h2>
          <p>
            ہم آپ کو تازہ روست کی گئی کافی فراہم کرتے ہیں۔ چاہے صبح کی طاقت چاہیے
            یا شام کی راحت — CoffeeSharp ہمیشہ حاضر ہے۔
          </p>
        </div>
        {/* 👇 یہ امیج ہے */}
        <div>
          <img
            src="/coffee-shop.jpg"
            alt="Coffee"
            className="rounded-xl shadow-lg w-full md:w-[400px] h-auto object-cover"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white border-t border-b py-16 px-6">
        <div className="container mx-auto text-center max-w-2xl">
          <h3 className="text-2xl font-semibold mb-4">ہمارے بارے میں</h3>
          <p>
            CoffeeSharp کا مقصد بہترین ذائقہ اور معیاری سروس دینا ہے تاکہ آپ ہر
            کپ میں خوشبو اور سکون محسوس کریں۔
          </p>
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="container mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold mb-6">آرڈر کریں</h3>
        <form className="grid gap-4 bg-white p-6 rounded-lg shadow">
          <input type="text" placeholder="آپ کا نام" className="p-3 border rounded" />
          <input type="tel" placeholder="0300-1234567" className="p-3 border rounded" />
          <select className="p-3 border rounded">
            <option>Espresso</option>
            <option>Latte</option>
            <option>Cappuccino</option>
          </select>
          <textarea placeholder="نوٹس (اختیاری)" rows={3} className="p-3 border rounded" />
          <button className="bg-amber-500 text-white px-5 py-3 rounded hover:bg-amber-600">
            آرڈر سبمٹ کریں
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 text-center py-6">
        <p>© {new Date().getFullYear()} CoffeeSharp — All rights reserved</p>
      </footer>
    </main>
  );
}
