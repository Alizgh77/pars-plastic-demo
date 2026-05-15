import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Filter,
  Grid3X3,
  Layers3,
  MapPin,
  PackageCheck,
  Phone,
  Search,
  Truck,
} from "lucide-react";
import { contact, products } from "../data/siteData";
import CrateVisual from "../components/CrateVisual";
import Footer from "../components/Footer";

export default function ConceptThree() {
  const categories = useMemo(
    () => ["همه", ...Array.from(new Set(products.map((item) => item.category)))],
    []
  );

  const [activeCategory, setActiveCategory] = useState("همه");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "همه") return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <main dir="rtl" className="min-h-screen bg-[#f8fbf6] text-emerald-950">
      <Header />
      <Hero />
      <UseCards />
      <ProductsGrid
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        filteredProducts={filteredProducts}
      />
      <Industries />
      <CatalogGuideSection />
      <Contact />
      <Footer theme="catalog" />
      <BackHome />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-[#f8fbf6]/95 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-800 text-white shadow-xl shadow-emerald-900/15">
            <Boxes className="h-6 w-6" />
          </div>
          <div>
            <p className="font-black">پارس پلاستیک</p>
            <p className="text-xs font-bold text-emerald-950/45">
              کاتالوگ محصولات صنعتی
            </p>
          </div>
        </div>

        <div className="hidden rounded-full bg-white p-1 shadow-lg shadow-emerald-950/5 lg:flex">
          {[
            ["همه محصولات", "#products"],
            ["کاربردها", "#uses"],
            ["راهنما", "#guide"],
            ["استعلام", "#contact"],
          ].map(([label, href], index) => (
            <a
              key={label}
              href={href}
              className={`rounded-full px-5 py-2.5 text-sm font-black transition ${
                index === 0
                  ? "bg-emerald-800 text-white"
                  : "text-emerald-950/55 hover:bg-emerald-50 hover:text-emerald-900"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-2xl bg-emerald-800 px-5 py-3 text-sm font-black text-white shadow-xl shadow-emerald-900/15"
        >
          تماس با فروش
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-y-0 left-0 hidden w-[42%] bg-emerald-950 lg:block" />
      <div className="absolute -right-32 top-12 h-96 w-96 rounded-full bg-emerald-200/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-800">
            <Grid3X3 className="h-4 w-4" />
            کاتالوگ محصولات صنعتی
          </div>

          <h1 className="max-w-3xl text-4xl font-black leading-[1.25] sm:text-6xl">
            محصول مناسب نیاز صنعتی خود را سریع پیدا کنید
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-semibold leading-9 text-emerald-950/65">
            جعبه‌های حمل میوه، مرغ، کیوی، شیر لیوانی، محصولات لبنیاتی و جعبه‌های
            مناسب انبارداری؛ دسته‌بندی‌شده برای انتخاب سریع و دریافت استعلام.
          </p>

          <div className="mt-8 grid max-w-2xl gap-3 rounded-[2rem] bg-white p-3 shadow-2xl shadow-emerald-950/10 sm:grid-cols-[1fr_auto]">
            <div className="flex items-center gap-3 px-4">
              <Search className="h-5 w-5 text-emerald-700" />
              <span className="font-bold text-emerald-950/50">
                جستجو در محصولات پلاستیکی صنعتی
              </span>
            </div>
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-800 px-6 py-4 font-black text-white"
            >
              مشاهده محصولات
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75 }}
          className="relative z-10 grid gap-4 sm:grid-cols-2"
        >
          {products.slice(0, 4).map((product, index) => (
            <div
              key={product.title}
              className={`rounded-[2rem] p-5 shadow-xl ${
                index % 2 === 0 ? "bg-white" : "bg-emerald-100"
              }`}
            >
              <CrateVisual color={product.color} size="sm" />
              <h3 className="mt-4 text-xl font-black">{product.title}</h3>
              <p className="mt-2 text-sm font-bold text-emerald-950/50">
                {product.category}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function UseCards() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
        {[
          ["حمل محصول", "مناسب حمل و جابه‌جایی روزانه"],
          ["انبارداری", "چیدمان و نگهداری بهتر کالا"],
          ["پخش و توزیع", "مناسب شبکه توزیع و فروشگاه"],
          ["صنایع غذایی", "کاربردی برای لبنیات، مرغ و میوه"],
        ].map(([title, text]) => (
          <div key={title} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-emerald-950/5">
            <PackageCheck className="mb-4 h-7 w-7 text-emerald-700" />
            <h3 className="text-xl font-black">{title}</h3>
            <p className="mt-2 text-sm font-semibold leading-7 text-emerald-950/50">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductsGrid({ categories, activeCategory, setActiveCategory, filteredProducts }) {
  return (
    <section id="products" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-800">
              <Filter className="h-4 w-4" />
              انتخاب بر اساس دسته‌بندی
            </div>
            <h2 className="text-4xl font-black leading-[1.3] sm:text-5xl">
              محصولات قابل استعلام
            </h2>
            <p className="mt-4 max-w-2xl leading-8 text-emerald-950/55">
              محصول موردنظر را بر اساس کاربرد انتخاب کنید و برای قیمت، تعداد و شرایط
              سفارش با واحد فروش تماس بگیرید.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-sm font-black transition ${
                  activeCategory === category
                    ? "bg-emerald-800 text-white"
                    : "bg-white text-emerald-950 shadow-sm"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="group rounded-[2rem] border border-emerald-950/10 bg-white p-4 shadow-xl shadow-emerald-950/5 transition hover:-translate-y-2"
            >
              <div className="rounded-[1.5rem] bg-[#f1f7ef] p-6">
                <CrateVisual color={product.color} stacked />
              </div>

              <div className="p-4">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800">
                  {product.category}
                </span>
                <h3 className="mt-4 text-2xl font-black">{product.title}</h3>
                <p className="mt-3 min-h-20 text-sm font-semibold leading-7 text-emerald-950/55">
                  {product.desc}
                </p>

                <div className="mt-4 rounded-2xl bg-emerald-50 p-4">
                  <p className="text-xs font-black text-emerald-700">کاربرد پیشنهادی</p>
                  <p className="mt-1 text-sm font-bold text-emerald-950/60">{product.usage}</p>
                </div>

                <a
                  href="#contact"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-800 px-5 py-4 font-black text-white"
                >
                  استعلام این محصول
                  <ArrowLeft className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section id="uses" className="bg-emerald-950 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black text-emerald-300">مناسب چه صنایعی؟</p>
          <h2 className="mt-4 text-4xl font-black leading-[1.35]">
            محصولات کاربردی برای مسیرهای پرتکرار حمل و نگهداری
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "سردخانه و انبار",
            "میدان تره‌بار و کشاورزی",
            "توزیع مرغ و مواد غذایی",
            "لبنیات و فروشگاه‌های زنجیره‌ای",
          ].map((item) => (
            <div key={item} className="rounded-[2rem] bg-white/10 p-6">
              <Truck className="mb-4 h-7 w-7 text-emerald-300" />
              <p className="text-xl font-black">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogGuideSection() {
  return (
    <section id="guide" className="relative overflow-hidden bg-[#f8fbf6] px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-lime-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-800">
              <ClipboardList className="h-4 w-4" />
              انتخاب ساده‌تر برای خرید صنعتی
            </div>

            <h2 className="text-4xl font-black leading-[1.3] sm:text-5xl">
              محصول را بر اساس کاربرد، صنعت و نوع حمل انتخاب کنید
            </h2>

            <p className="mt-6 text-lg font-semibold leading-9 text-emerald-950/60">
              این مسیر طراحی بیشتر شبیه یک کاتالوگ فروش مدرن است؛ کاربر سریع محصول را می‌بیند،
              کاربردش را می‌فهمد و بدون پیچیدگی برای استعلام قیمت اقدام می‌کند.
            </p>
          </div>

          <div className="rounded-[2.8rem] bg-white p-6 shadow-2xl shadow-emerald-950/10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-black text-emerald-700">راهنمای انتخاب</p>
                <h3 className="mt-1 text-3xl font-black">مسیر سریع استعلام</h3>
              </div>
              <Layers3 className="h-10 w-10 text-emerald-800" />
            </div>

            <div className="space-y-4">
              {[
                ["نوع محصول", "مثلاً جعبه حمل میوه، مرغ، شیر لیوانی یا جعبه صنعتی"],
                ["تعداد موردنیاز", "مناسب برای سفارش‌های پخش، انبار، سردخانه یا خط تولید"],
                ["کاربرد محصول", "حمل، چیدمان، نگهداری، توزیع یا استفاده روزمره"],
                ["تماس با فروش", "دریافت راهنمایی، قیمت و شرایط سفارش"],
              ].map(([title, text], index) => (
                <div
                  key={title}
                  className="grid gap-4 rounded-[2rem] bg-[#f1f7ef] p-5 sm:grid-cols-[auto_1fr]"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-800 text-lg font-black text-white">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-black">{title}</p>
                    <p className="mt-1 text-sm font-semibold leading-7 text-emerald-950/50">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            ["سریع", "کاربر بدون خواندن متن‌های طولانی به محصول می‌رسد."],
            ["محصول‌محور", "تمرکز اصلی روی دسته‌بندی و کارت‌های محصول است."],
            ["فروش‌محور", "هر محصول مسیر مستقیم برای استعلام قیمت دارد."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[2rem] bg-white p-7 shadow-xl shadow-emerald-950/5">
              <CheckCircle2 className="mb-5 h-8 w-8 text-emerald-700" />
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-3 text-sm font-semibold leading-7 text-emerald-950/50">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[2.5rem] bg-white p-8 shadow-2xl shadow-emerald-950/5">
          <h2 className="text-4xl font-black leading-[1.3]">
            برای استعلام سریع محصول با واحد فروش تماس بگیرید
          </h2>
          <p className="mt-5 leading-8 text-emerald-950/55">
            نام محصول، تعداد موردنیاز و کاربرد را اعلام کنید تا راهنمایی دقیق‌تری
            برای انتخاب و قیمت دریافت کنید.
          </p>
          <a
            href={`tel:${contact.phoneMobileHref}`}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-800 px-7 py-4 font-black text-white"
          >
            تماس مستقیم
            <Phone className="h-5 w-5" />
          </a>
        </div>

        <div className="rounded-[2.5rem] bg-emerald-950 p-8 text-white">
          <MapPin className="mb-6 h-8 w-8 text-emerald-300" />
          <h3 className="text-2xl font-black">دفتر تهران</h3>
          <p className="mt-5 leading-8 text-white/60">{contact.tehran}</p>
        </div>
      </div>
    </section>
  );
}

function BackHome() {
  return (
    <Link
      to="/"
      className="fixed bottom-5 left-5 z-50 rounded-full bg-emerald-950 px-5 py-3 text-sm font-black text-white shadow-2xl"
    >
      انتخاب طرح‌ها
    </Link>
  );
}
