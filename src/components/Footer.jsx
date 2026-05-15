import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Boxes,
  Factory,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
} from "lucide-react";
import { contact } from "../data/siteData";

const themeMap = {
  warm: {
    bg: "bg-slate-950",
    accent: "text-orange-300",
    button: "bg-orange-600 hover:bg-orange-700 text-white",
    line: "border-white/10",
  },
  premium: {
    bg: "bg-[#07111f]",
    accent: "text-[#d7b56d]",
    button: "bg-[#d7b56d] hover:bg-[#c59e4b] text-[#08111f]",
    line: "border-[#d7b56d]/20",
  },
  catalog: {
    bg: "bg-emerald-950",
    accent: "text-emerald-300",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
    line: "border-white/10",
  },
};

export default function Footer({ theme = "warm" }) {
  const current = themeMap[theme] || themeMap.warm;

  return (
    <footer className={`${current.bg} text-white`} dir="rtl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className={`grid gap-10 border-b ${current.line} pb-10 lg:grid-cols-[1.2fr_0.75fr_0.75fr_1fr]`}>
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-13 w-13 place-items-center rounded-2xl bg-white text-slate-950">
                <Boxes className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xl font-black">پارس پلاستیک</p>
                <p className="mt-1 text-sm font-medium text-white/45">
                  تولیدکننده محصولات پلاستیکی صنعتی
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm font-medium leading-8 text-white/55">
              تولید انواع جعبه‌های حمل، محصولات پلاستیکی صنعتی، جعبه‌های لبنیاتی،
              محصولات تزریقی، بادی و ورق برای استفاده در صنایع مختلف، پخش و انبارداری.
            </p>

            <Link
              to="/"
              className={`mt-6 inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition ${current.button}`}
            >
              مشاهده سایر طرح‌ها
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className={`mb-5 text-sm font-black ${current.accent}`}>دسترسی سریع</p>
            <div className="space-y-3 text-sm font-bold text-white/60">
              <a href="#products" className="block transition hover:text-white">محصولات</a>
              <a href="#about" className="block transition hover:text-white">درباره ما</a>
              <a href="#timeline" className="block transition hover:text-white">تاریخچه</a>
              <a href="#contact" className="block transition hover:text-white">تماس با ما</a>
            </div>
          </div>

          <div>
            <p className={`mb-5 text-sm font-black ${current.accent}`}>محصولات</p>
            <div className="space-y-3 text-sm font-bold text-white/60">
              <p>جعبه حمل میوه</p>
              <p>جعبه حمل مرغ</p>
              <p>جعبه شیر لیوانی</p>
              <p>جعبه لبنیاتی</p>
              <p>جعبه صنعتی</p>
            </div>
          </div>

          <div>
            <p className={`mb-5 text-sm font-black ${current.accent}`}>ارتباط با ما</p>
            <div className="space-y-4">
              <a href={`tel:${contact.phoneMobileHref}`} className="flex gap-3 text-sm font-bold text-white/65 transition hover:text-white">
                <Phone className="mt-0.5 h-5 w-5 shrink-0" />
                {contact.phoneMobile}
              </a>

              <a href={`tel:${contact.phoneOfficeHref}`} className="flex gap-3 text-sm font-bold text-white/65 transition hover:text-white">
                <Factory className="mt-0.5 h-5 w-5 shrink-0" />
                {contact.phoneOffice}
              </a>

              <a href={`mailto:${contact.email}`} className="flex gap-3 text-sm font-bold text-white/65 transition hover:text-white">
                <Mail className="mt-0.5 h-5 w-5 shrink-0" />
                {contact.email}
              </a>

              <p className="flex gap-3 text-sm font-medium leading-7 text-white/55">
                <MapPin className="mt-1 h-5 w-5 shrink-0" />
                {contact.tehran}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-sm font-medium text-white/40 sm:flex-row">
          <p>© پارس پلاستیک — تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-2">
            <PackageCheck className="h-4 w-4" />
            <span>تولید صنعتی، کیفیت پایدار، پاسخ‌گویی به نیاز صنایع</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
