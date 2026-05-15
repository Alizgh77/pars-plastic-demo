import { Link } from "react-router-dom";
import { ArrowLeft, Boxes, Crown, Factory, Grid3X3 } from "lucide-react";

const concepts = [
  {
    path: "/concept-1",
    label: "طرح اول",
    title: "صنعتی گرم",
    desc: "فضایی نزدیک به تولید، انبارداری، حمل‌ونقل و استفاده واقعی از جعبه‌های پلاستیکی صنعتی.",
    palette: "کرم، نارنجی، خاکستری صنعتی",
    icon: Factory,
    gradient: "from-orange-500 to-amber-500",
  },
  {
    path: "/concept-2",
    label: "طرح دوم",
    title: "میراث شرکتی",
    desc: "تمرکز بر قدمت، اعتبار، کیفیت تولید و جایگاه برند به عنوان یک مجموعه باسابقه صنعتی.",
    palette: "سرمه‌ای، طلایی، سفید لوکس",
    icon: Crown,
    gradient: "from-[#d7b56d] to-[#8a672a]",
  },
  {
    path: "/concept-3",
    label: "طرح سوم",
    title: "کاتالوگ محصول",
    desc: "محصول‌محور، سریع، فروش‌محور و مناسب کاربرانی که می‌خواهند سریع محصول موردنیاز را پیدا کنند.",
    palette: "سفید، سبز صنعتی، خاکستری روشن",
    icon: Grid3X3,
    gradient: "from-emerald-500 to-lime-500",
  },
];

export default function HomeSelector() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <section className="relative px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-grid-white opacity-30" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500">
              <Boxes className="h-6 w-6" />
            </div>
            <div>
              <p className="font-black">پارس پلاستیک</p>
              <p className="text-sm text-white/45">مسیرهای پیشنهادی بازطراحی</p>
            </div>
          </div>

          <div className="mt-16 max-w-4xl">
            <p className="text-sm font-bold text-orange-300">انتخاب مسیر طراحی</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.45] sm:text-6xl">
              سه رویکرد متفاوت برای نمایش هویت صنعتی پارس پلاستیک
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-white/60">
              هر طرح با نگاه متفاوتی طراحی شده است؛ یکی نزدیک به فضای تولید و انبار،
              یکی بر پایه اعتبار و سابقه برند، و دیگری کاملاً محصول‌محور و مناسب
              انتخاب سریع محصولات.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {concepts.map((concept) => {
              const Icon = concept.icon;

              return (
                <Link
                  key={concept.path}
                  to={concept.path}
                  className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl transition hover:-translate-y-2 hover:bg-white/[0.09]"
                >
                  <div className={`absolute -left-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${concept.gradient} opacity-20 blur-2xl transition group-hover:opacity-35`} />

                  <div className="relative mb-8 flex items-center justify-between">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white/75">
                      {concept.label}
                    </span>
                    <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${concept.gradient} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <h2 className="relative text-3xl font-black">{concept.title}</h2>
                  <p className="relative mt-4 min-h-24 text-sm font-medium leading-7 text-white/55">
                    {concept.desc}
                  </p>

                  <div className="relative mt-6 space-y-2 text-sm font-bold text-white/45">
                    <p>فونت: وزیرمتن</p>
                    <p>رنگ‌بندی: {concept.palette}</p>
                  </div>

                  <div className="relative mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950 transition group-hover:bg-orange-500 group-hover:text-white">
                    مشاهده طرح
                    <ArrowLeft className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
