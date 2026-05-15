import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Boxes,
  Factory,
  History,
  Layers3,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Warehouse,
} from "lucide-react";
import { contact, products, stats, timeline } from "../data/siteData";
import CrateVisual from "../components/CrateVisual";
import Footer from "../components/Footer";

export default function ConceptOne() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#f6f3ee] text-slate-950">
      <Header />
      <Hero />
      <About />
      <ProductsSection />
      <IndustrialShowcase />
      <WhySection />
      <TimelineSection />
      <ContactSection />
      <Footer theme="warm" />
      <BackHome />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/10 bg-[#f6f3ee]/90 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden border-b border-slate-900/10 py-2 text-xs font-bold text-slate-500 lg:flex lg:items-center lg:justify-between">
          <p>تولیدکننده محصولات پلاستیکی صنعتی، جعبه‌های حمل و محصولات کاربردی</p>
          <p>تهران | اصفهان | فروش و استعلام قیمت</p>
        </div>

        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-900/15">
              <Boxes className="h-6 w-6" />
            </div>
            <div>
              <p className="font-black">پارس پلاستیک</p>
              <p className="text-xs font-bold text-slate-500">محصولات پلاستیکی صنعتی</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {[
              ["محصولات", "#products"],
              ["درباره ما", "#about"],
              ["کاربردها", "#showcase"],
              ["تاریخچه", "#timeline"],
              ["تماس", "#contact"],
            ].map(([item, href]) => (
              <a
                key={item}
                href={href}
                className="rounded-full px-4 py-2 text-sm font-black text-slate-600 transition hover:bg-slate-900 hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-orange-600 px-5 py-3 text-sm font-black text-white shadow-xl shadow-orange-600/20 transition hover:bg-orange-700"
          >
            استعلام قیمت
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-orange-200/60 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-slate-300/45 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-orange-600" />
            تولید صنعتی، حمل مطمئن، استفاده مداوم
          </div>

          <h1 className="max-w-3xl text-4xl font-black leading-[1.3] sm:text-6xl">
            تولیدکننده جعبه‌ها و محصولات پلاستیکی صنعتی برای حمل، انبارش و توزیع
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-9 text-slate-600">
            پارس پلاستیک با تکیه بر تجربه چند دهه‌ای، تولیدکننده انواع جعبه حمل
            میوه، جعبه حمل مرغ، جعبه شیر لیوانی، جعبه لبنیاتی و محصولات کاربردی
            برای صنایع مختلف است.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-7 py-4 font-black text-white shadow-2xl shadow-slate-900/20 transition hover:-translate-y-1"
            >
              مشاهده محصولات
              <ArrowLeft className="h-5 w-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-black text-slate-900 shadow-xl transition hover:-translate-y-1"
            >
              دریافت مشاوره و قیمت
              <Phone className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white/80 p-4 shadow-xl shadow-slate-900/5"
              >
                <p className="text-2xl font-black">{item.value}</p>
                <p className="mt-1 text-xs font-bold text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75 }}
          className="relative"
        >
          <div className="relative rounded-[3rem] bg-slate-900 p-5 shadow-2xl shadow-slate-950/30">
            <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_25%_20%,rgba(249,115,22,0.35),transparent_32%)]" />
            <div className="relative rounded-[2.5rem] bg-[#efe7da] p-6">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-orange-700">خط تولید و انبار محصول</p>
                  <h2 className="text-2xl font-black">جعبه‌های پلاستیکی صنعتی</h2>
                </div>
                <Warehouse className="h-9 w-9 text-slate-700" />
              </div>

              <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-grid-dark">
                <div className="absolute bottom-8 right-8 h-20 w-56 rounded-2xl bg-amber-800/70 shadow-xl" />
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute bottom-24 right-16"
                >
                  <CrateVisual color="orange" stacked />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5 }}
                  className="absolute bottom-10 left-10 scale-90"
                >
                  <CrateVisual color="emerald" />
                </motion.div>
                <div className="absolute bottom-44 left-24 scale-75">
                  <CrateVisual color="sky" />
                </div>

                <div className="absolute right-5 top-5 rounded-2xl bg-white/85 p-4 shadow-xl backdrop-blur-xl">
                  <p className="text-xs font-black text-slate-500">کاربرد اصلی</p>
                  <p className="mt-1 font-black">حمل و توزیع</p>
                </div>
                <div className="absolute bottom-5 left-5 rounded-2xl bg-slate-950 p-4 text-white shadow-xl">
                  <p className="text-xs font-black text-white/50">محصولات پرمصرف</p>
                  <p className="mt-1 font-black">میوه، مرغ، لبنیات</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 p-8 text-white">
          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-orange-500/25 blur-3xl" />
          <Factory className="relative mb-8 h-12 w-12 text-orange-300" />
          <h2 className="relative text-3xl font-black leading-[1.5]">
            تولید محصولاتی که در محیط واقعی کار استفاده می‌شوند
          </h2>
          <p className="relative mt-5 leading-8 text-white/60">
            تمرکز مجموعه بر محصولاتی است که هر روز در حمل، پخش، چیدمان و انبارداری
            به کار می‌روند؛ محصولاتی مقاوم، قابل اتکا و مناسب استفاده مداوم.
          </p>
        </div>

        <div>
          <p className="text-sm font-black text-orange-700">درباره پارس پلاستیک</p>
          <h2 className="mt-4 text-4xl font-black leading-[1.45]">
            سابقه تولید، شناخت نیاز صنعت و تمرکز بر محصول کاربردی
          </h2>
          <p className="mt-6 text-lg leading-9 text-slate-600">
            پارس پلاستیک در زمینه تولید جعبه‌های حمل، جعبه‌های لبنیاتی، محصولات
            تزریقی، بادی و ورق‌های پلاستیکی فعالیت دارد. محصولات این مجموعه برای
            استفاده در حمل‌ونقل، پخش، انبارداری و صنایع مختلف طراحی و تولید می‌شوند.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["جعبه‌های حمل", "برای میوه، مرغ، کیوی و محصولات غذایی"],
              ["محصولات صنعتی", "برای انبارداری، تولید، پخش و زنجیره تأمین"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-900/5">
                <PackageCheck className="mb-4 h-7 w-7 text-orange-600" />
                <h3 className="font-black">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsSection() {
  return (
    <section id="products" className="bg-slate-900 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black text-orange-300">محصولات</p>
          <h2 className="mt-4 text-4xl font-black leading-[1.4]">
            جعبه‌ها و محصولات مناسب حمل، پخش و انبارداری
          </h2>
          <p className="mt-4 leading-8 text-white/55">
            بخشی از محصولات پرکاربرد مجموعه برای صنایع غذایی، کشاورزی، لبنیات،
            انبارداری و شبکه توزیع.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-[2.3rem] border border-white/10 bg-white/[0.06] p-4 transition hover:-translate-y-2 hover:bg-white/[0.09]"
            >
              <div className="rounded-[2rem] bg-white/10 p-6">
                <CrateVisual color={product.color} dark stacked />
              </div>
              <div className="p-4">
                <span className="rounded-full bg-orange-400/15 px-3 py-1 text-xs font-black text-orange-100">
                  {product.category}
                </span>
                <h3 className="mt-4 text-2xl font-black">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">{product.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustrialShowcase() {
  return (
    <section id="showcase" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-orange-200/50 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-slate-300/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-orange-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              کاربرد واقعی در مسیر تولید و توزیع
            </div>

            <h2 className="text-4xl font-black leading-[1.35] sm:text-5xl">
              از خط تولید تا انبار، از سردخانه تا شبکه پخش
            </h2>

            <p className="mt-6 text-lg font-medium leading-9 text-slate-600">
              محصولات پارس پلاستیک برای استفاده روزمره در محیط‌های صنعتی طراحی شده‌اند؛
              جایی که دوام، چیدمان مناسب، شست‌وشوی مداوم و جابه‌جایی آسان اهمیت دارد.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["مناسب سردخانه", "چیدمان منظم، تهویه بهتر و جابه‌جایی ساده‌تر."],
                ["مناسب پخش", "قابل استفاده در مسیرهای حمل و توزیع روزانه."],
                ["مناسب انبار", "کمک به نظم‌دهی کالا و استفاده بهینه از فضا."],
                ["مناسب صنایع غذایی", "پرکاربرد برای میوه، مرغ، لبنیات و مواد غذایی."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[2rem] bg-white p-5 shadow-xl shadow-slate-900/5">
                  <PackageCheck className="mb-4 h-7 w-7 text-orange-600" />
                  <h3 className="text-lg font-black">{title}</h3>
                  <p className="mt-2 text-sm font-medium leading-7 text-slate-500">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[3rem] bg-slate-900 p-6 shadow-2xl shadow-slate-950/20">
            <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.24),transparent_35%)]" />
            <div className="relative rounded-[2.4rem] bg-[#efe7da] p-7">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-black text-orange-700">نمای کاربرد محصول</p>
                  <h3 className="mt-1 text-3xl font-black">چیدمان جعبه‌های صنعتی</h3>
                </div>
                <Layers3 className="h-10 w-10 text-slate-800" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {["orange", "emerald", "sky", "slate"].map((color) => (
                  <div key={color} className="rounded-[2rem] bg-white/70 p-4 shadow-xl">
                    <CrateVisual color={color} size="sm" />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[2rem] bg-slate-900 p-5 text-white">
                <p className="text-sm font-bold text-white/50">تمرکز محصول</p>
                <p className="mt-2 text-2xl font-black">
                  دوام، چیدمان، حمل آسان و استفاده مداوم
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  const items = [
    ["کیفیت قابل اتکا", "تولید با تمرکز بر دوام، استحکام و استفاده طولانی‌مدت.", ShieldCheck],
    ["مناسب محیط صنعتی", "کاربردی برای کارخانه، سردخانه، پخش و انبارداری.", Factory],
    ["حمل و توزیع آسان", "طراحی‌شده برای چیدمان، جابه‌جایی و استفاده مکرر.", Truck],
  ];

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {items.map(([title, text, Icon]) => (
          <div key={title} className="rounded-[2rem] bg-white p-7 shadow-xl shadow-slate-900/5">
            <Icon className="mb-5 h-8 w-8 text-orange-600" />
            <h3 className="text-2xl font-black">{title}</h3>
            <p className="mt-3 leading-8 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TimelineSection() {
  return (
    <section id="timeline" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <History className="mx-auto mb-5 h-10 w-10 text-orange-600" />
          <h2 className="text-4xl font-black">تاریخچه مجموعه</h2>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-900/5">
              <p className="text-3xl font-black text-orange-600">{item.year}</p>
              <h3 className="mt-4 text-xl font-black">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[3rem] bg-white p-8 shadow-2xl shadow-slate-900/5">
          <h2 className="text-4xl font-black leading-[1.4]">
            برای استعلام قیمت و دریافت راهنمایی با ما در ارتباط باشید
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            جهت انتخاب محصول مناسب، بررسی موجودی، تعداد موردنیاز و دریافت قیمت،
            با واحد فروش پارس پلاستیک تماس بگیرید.
          </p>
          <a
            href={`tel:${contact.phoneMobileHref}`}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-orange-600 px-6 py-4 font-black text-white"
          >
            تماس مستقیم
            <Phone className="h-5 w-5" />
          </a>
        </div>

        <div className="rounded-[3rem] bg-slate-900 p-8 text-white">
          <MapPin className="mb-5 h-8 w-8 text-orange-300" />
          <h3 className="text-2xl font-black">دفتر تهران</h3>
          <p className="mt-4 leading-8 text-white/60">{contact.tehran}</p>
        </div>
      </div>
    </section>
  );
}

function BackHome() {
  return (
    <Link
      to="/"
      className="fixed bottom-5 left-5 z-50 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-2xl"
    >
      انتخاب طرح‌ها
    </Link>
  );
}
