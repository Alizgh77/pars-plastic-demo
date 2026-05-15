import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  Boxes,
  Building2,
  CheckCircle2,
  Crown,
  Factory,
  Gem,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { contact, products, timeline } from "../data/siteData";
import CrateVisual from "../components/CrateVisual";
import Footer from "../components/Footer";

export default function ConceptTwo() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f1e4] text-[#08111f]">
      <Header />
      <Hero />
      <Heritage />
      <Values />
      <Products />
      <PremiumTrustSection />
      <Contact />
      <Footer theme="premium" />
      <BackHome />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#08111f]/95 text-white backdrop-blur-2xl">
      <div className="border-b border-[#d7b56d]/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs font-bold text-white/45 sm:px-6 lg:px-8">
          <p>پارس پلاستیک | اعتماد صنعتی از ۱۳۳۰</p>
          <p className="hidden sm:block">تولید محصولات پلاستیکی برای صنایع، پخش و انبارداری</p>
        </div>
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-[#d7b56d] text-[#08111f] shadow-xl shadow-[#d7b56d]/20">
            <Boxes className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-black">پارس پلاستیک</p>
            <p className="text-xs font-bold text-white/45">برند باسابقه در صنعت پلاستیک</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          <a href="#heritage" className="text-sm font-bold text-white/60 transition hover:text-[#d7b56d]">تاریخچه</a>
          <a href="#products" className="text-sm font-bold text-white/60 transition hover:text-[#d7b56d]">محصولات</a>
          <a href="#trust" className="text-sm font-bold text-white/60 transition hover:text-[#d7b56d]">کیفیت</a>
          <a href="#contact" className="text-sm font-bold text-white/60 transition hover:text-[#d7b56d]">تماس</a>
        </nav>

        <a
          href="#products"
          className="rounded-full border border-[#d7b56d]/40 px-5 py-3 text-sm font-black text-[#d7b56d] transition hover:bg-[#d7b56d] hover:text-[#08111f]"
        >
          مشاهده محصولات
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#08111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,184,106,0.22),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(255,255,255,0.08),transparent_32%)]" />
      <div className="absolute inset-0 bg-grid-white opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d7b56d]/30 bg-[#d7b56d]/10 px-4 py-2 text-sm font-bold text-[#f4dda3]">
              <Award className="h-4 w-4" />
              از ۱۳۳۰ تا امروز
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.28] sm:text-7xl">
              اعتماد ماندگار در صنعت پلاستیک ایران
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-10 text-white/65">
              پارس پلاستیک با پشتوانه تجربه، استمرار در تولید و شناخت نیاز صنایع،
              تولیدکننده جعبه‌ها و محصولات پلاستیکی مقاوم برای حمل، پخش و نگهداری
              کالا است.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#heritage"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d7b56d] px-8 py-4 font-black text-[#08111f] shadow-2xl shadow-[#d7b56d]/20"
              >
                مشاهده مسیر برند
                <ArrowLeft className="h-5 w-5" />
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 font-black text-white"
              >
                محصولات منتخب
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75 }}
            className="relative"
          >
            <div className="rounded-[3rem] border border-[#d7b56d]/25 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[2.4rem] bg-[#f7f1e4] p-8 text-[#08111f]">
                <div className="mb-8 flex items-start justify-between gap-6">
                  <div>
                    <p className="text-sm font-black text-[#8a672a]">پارس پلاستیک</p>
                    <h2 className="mt-2 text-4xl font-black leading-[1.3]">
                      کیفیتی که در مسیر تولید و توزیع دیده می‌شود
                    </h2>
                  </div>
                  <Crown className="h-12 w-12 shrink-0 text-[#b89145]" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-[2rem] bg-white p-6 shadow-xl">
                    <p className="text-sm font-bold text-slate-500">سابقه فعالیت</p>
                    <p className="mt-4 text-5xl font-black text-[#b89145]">۷۰+</p>
                    <p className="mt-2 font-bold text-slate-500">سال تجربه تولید</p>
                  </div>

                  <div className="rounded-[2rem] bg-[#08111f] p-6 text-white shadow-xl">
                    <Gem className="mb-5 h-8 w-8 text-[#d7b56d]" />
                    <p className="text-2xl font-black">تولید قابل اتکا</p>
                    <p className="mt-3 leading-7 text-white/55">
                      برای صنایع، انبارها، پخش و خطوط تأمین
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-3">
                  {["orange", "emerald", "sky"].map((color) => (
                    <div key={color} className="rounded-2xl bg-white p-3 shadow-lg">
                      <CrateVisual color={color} size="sm" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  return (
    <section id="heritage" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-black text-[#b89145]">درباره مجموعه</p>
            <h2 className="mt-5 text-5xl font-black leading-[1.35]">
              سابقه‌ای که پشت هر محصول دیده می‌شود
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-10 text-slate-600">
            <p>
              پارس پلاستیک مسیر خود را با تولید محصولات پلاستیکی آغاز کرده و با
              توسعه فعالیت در طول سال‌ها، به تولید جعبه‌های صنعتی، جعبه‌های حمل،
              محصولات لبنیاتی و راهکارهای کاربردی پلاستیکی برای صنایع مختلف رسیده است.
            </p>
            <p>
              در این نگاه، سایت فقط ویترین محصول نیست؛ بلکه تصویر یک مجموعه باسابقه،
              قابل اعتماد و منظم در صنعت پلاستیک است.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-4">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border-r-4 border-[#b89145] bg-white p-7 shadow-xl shadow-slate-900/5"
            >
              <p className="text-4xl font-black text-[#b89145]">{item.year}</p>
              <h3 className="mt-5 text-2xl font-black">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-500">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-black text-[#b89145]">ارزش‌های تولید</p>
          <h2 className="mt-4 text-5xl font-black leading-[1.35]">
            کیفیت، تجربه و تداوم در تولید
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ["کنترل کیفیت", "تمرکز بر دوام، استحکام و عملکرد مناسب در استفاده مداوم."],
            ["شناخت صنعت", "درک نیازهای پخش، حمل، انبارداری و صنایع غذایی."],
            ["اعتماد بلندمدت", "تولید محصولاتی که در چرخه کاری مشتری نقش روزانه دارند."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[2rem] border border-slate-100 bg-[#f7f1e4] p-8">
              <ShieldCheck className="mb-6 h-9 w-9 text-[#b89145]" />
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-4 leading-8 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="bg-[#08111f] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-black text-[#d7b56d]">محصولات منتخب</p>
            <h2 className="mt-4 text-5xl font-black leading-[1.35]">
              محصولات قابل اتکا برای زنجیره تأمین حرفه‌ای
            </h2>
          </div>
          <p className="max-w-xl leading-8 text-white/55">
            کیفیت، نظم و تداوم در محصولاتی که هر روز در مسیر تولید و توزیع
            استفاده می‌شوند.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.slice(0, 6).map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-[#d7b56d]/20 bg-white/[0.04] p-6 transition hover:-translate-y-2 hover:bg-white/[0.07]"
            >
              <div className="mb-8 rounded-[1.5rem] bg-white/5 p-5">
                <CrateVisual color={product.color} dark stacked />
              </div>
              <p className="text-sm font-black text-[#d7b56d]">{product.category}</p>
              <h3 className="mt-3 text-2xl font-black">{product.title}</h3>
              <p className="mt-4 leading-8 text-white/55">{product.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PremiumTrustSection() {
  return (
    <section id="trust" className="relative overflow-hidden bg-[#f7f1e4] px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#d7b56d]/25 blur-3xl" />
      <div className="absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-slate-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7b56d]/30 bg-white px-4 py-2 text-sm font-black text-[#8a672a] shadow-sm">
              <Sparkles className="h-4 w-4" />
              اعتبار، نظم و کیفیت تولید
            </div>

            <h2 className="text-4xl font-black leading-[1.35] sm:text-5xl">
              محصول صنعتی زمانی ارزشمند است که در استفاده روزانه قابل اتکا باشد
            </h2>

            <p className="mt-6 text-lg font-medium leading-9 text-slate-600">
              در صنایع غذایی، کشاورزی، لبنیات، سردخانه و شبکه پخش، کیفیت محصول فقط در ظاهر
              خلاصه نمی‌شود؛ دوام، قابلیت شست‌وشو، چیدمان، حمل آسان و ثبات تولید اهمیت دارد.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["ثبات در تولید", "تمرکز بر کیفیت یکنواخت در سفارش‌های صنعتی و تکرارشونده."],
              ["مناسب خرید سازمانی", "معرفی روشن محصول برای تصمیم‌گیری سریع‌تر مشتری صنعتی."],
              ["اعتبار چند دهه‌ای", "نمایش سابقه مجموعه به عنوان پشتوانه اعتماد مشتری."],
              ["هویت رسمی‌تر", "مناسب برندهایی که تصویر جدی‌تر و سطح بالاتری می‌خواهند."],
            ].map(([title, text]) => (
              <div
                key={title}
                className="border border-[#d7b56d]/25 bg-white p-7 shadow-xl shadow-slate-900/5"
              >
                <CheckCircle2 className="mb-5 h-8 w-8 text-[#b89145]" />
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-[#08111f] p-8 text-white shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <Building2 className="mb-6 h-10 w-10 text-[#d7b56d]" />
              <h3 className="text-4xl font-black leading-[1.35]">
                مناسب برای معرفی یک برند صنعتی باسابقه
              </h3>
              <p className="mt-5 leading-8 text-white/55">
                این مسیر طراحی، پارس پلاستیک را نه صرفاً به عنوان فروشنده محصول، بلکه به عنوان
                یک تولیدکننده معتبر و قابل اتکا نمایش می‌دهد.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {["۱۳۳۰", "کیفیت", "تولید"].map((item) => (
                <div key={item} className="border border-white/10 bg-white/5 p-6">
                  <p className="text-3xl font-black text-[#d7b56d]">{item}</p>
                  <p className="mt-3 text-sm font-bold text-white/45">
                    پشتوانه اعتماد مشتریان صنعتی
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="bg-[#08111f] p-10 text-white">
          <h2 className="text-5xl font-black leading-[1.35]">
            برای انتخاب محصول مناسب با ما در ارتباط باشید
          </h2>
          <p className="mt-6 leading-9 text-white/60">
            واحد فروش آماده راهنمایی برای انتخاب محصول، بررسی تعداد، کاربرد و دریافت
            قیمت روز است.
          </p>
          <a
            href={`tel:${contact.phoneMobileHref}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d7b56d] px-7 py-4 font-black text-[#08111f]"
          >
            تماس مستقیم
            <Phone className="h-5 w-5" />
          </a>
        </div>

        <div className="border border-slate-200 bg-white p-10">
          <MapPin className="mb-6 h-9 w-9 text-[#b89145]" />
          <h3 className="text-3xl font-black">دفتر تهران</h3>
          <p className="mt-5 leading-9 text-slate-600">{contact.tehran}</p>
        </div>
      </div>
    </section>
  );
}

function BackHome() {
  return (
    <Link
      to="/"
      className="fixed bottom-5 left-5 z-50 rounded-full bg-[#d7b56d] px-5 py-3 text-sm font-black text-[#08111f] shadow-2xl"
    >
      انتخاب طرح‌ها
    </Link>
  );
}
