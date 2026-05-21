"use client";

import { FormEvent, ReactNode, useEffect, useState } from "react";

type Service = {
  title: string;
  description: string;
  items: string[];
  icon: ReactNode;
  colorClass: string;
};

type Slide = {
  eyebrow: string;
  title: string;
  description: string;
  src: string;
  alt: string;
};

type Testimonial = {
  name: string;
  pet: string;
  service: string;
  quote: string;
  detail: string;
  rating: string;
};

const mapUrl =
  "https://api.map.baidu.com/place/search?query=%E4%B8%8A%E6%B5%B7%E5%B8%82%E9%97%B5%E8%A1%8C%E5%8C%BA%E4%B8%9C%E5%B7%9D%E8%B7%AF666%E5%8F%B7&region=%E4%B8%8A%E6%B5%B7&output=html&src=muzao.petcare";
const amapUrl =
  "https://uri.amap.com/search?keyword=%E4%B8%8A%E6%B5%B7%E5%B8%82%E9%97%B5%E8%A1%8C%E5%8C%BA%E4%B8%9C%E5%B7%9D%E8%B7%AF666%E5%8F%B7&city=%E4%B8%8A%E6%B5%B7&view=map";

const services: Service[] = [
  {
    title: "基础清洁",
    description: "温和香波、双遍冲洗、耳眼周护理。",
    items: ["适合日常维护", "含指甲修剪", "吹干后梳顺"],
    colorClass: "bg-mint",
    icon: <BasicCleanIcon />,
  },
  {
    title: "深层护毛",
    description: "针对浮毛、毛躁、静电和换季掉毛。",
    items: ["皮毛状态评估", "护毛素停留", "开结另行评估"],
    colorClass: "bg-coral",
    icon: <DeepCareIcon />,
  },
  {
    title: "造型修剪",
    description: "面部、脚底、腹底、整体造型精修。",
    items: ["先沟通版型", "适合长毛犬猫", "保留自然轮廓"],
    colorClass: "bg-blue",
    icon: <GroomIcon />,
  },
  {
    title: "敏感护理",
    description: "为幼宠、老年宠和紧张宠物降刺激。",
    items: ["低噪烘干", "分段休息", "独立安抚空间"],
    colorClass: "bg-sun text-[#5b4120]",
    icon: <SensitiveIcon />,
  },
];

const slides: Slide[] = [
  {
    eyebrow: "Reception",
    title: "接待与零售区",
    description:
      "浅木、石材和柔和灯光营造第一眼的干净感，洗护用品和前台动线清晰有序。",
    src: "/assets/interior-reception.png",
    alt: "中国高端宠物洗护店接待和零售区域",
  },
  {
    eyebrow: "Grooming Suite",
    title: "专业洗护区",
    description:
      "独立洗护位、透明隔断和防滑地面，让护理流程更安静，也更容易保持洁净。",
    src: "/assets/interior-grooming.png",
    alt: "中国高端宠物洗护店专业洗护工作区",
  },
  {
    eyebrow: "Lounge",
    title: "休息等候区",
    description:
      "护理后可在独立休息格和主人等候区放松，降低紧张感，等待接送更从容。",
    src: "/assets/interior-lounge.png",
    alt: "中国高端宠物洗护店宠物休息和主人等候区",
  },
];

const prices = [
  {
    tag: "日常",
    title: "基础洗护",
    description: "适合定期洗澡、毛发状态良好的宠物。",
    amount: "¥88",
    items: ["沐浴、吹干、梳毛", "耳道清洁、眼周清洁", "指甲修剪、脚底毛处理"],
    featured: false,
  },
  {
    tag: "推荐",
    title: "舒缓护毛",
    description: "适合换季掉毛、毛躁和皮肤容易紧张的宠物。",
    amount: "¥138",
    items: ["基础洗护全部项目", "护毛素护理和深层梳通", "低噪烘干和护理记录"],
    featured: true,
  },
  {
    tag: "造型",
    title: "洗剪造型",
    description: "适合贵宾、比熊、长毛猫等需要轮廓修剪的宠物。",
    amount: "¥249",
    items: ["美容师版型沟通", "面部、身体、四肢精修", "造型后照片和护理建议"],
    featured: false,
  },
];

const testimonials: Testimonial[] = [
  {
    name: "林女士",
    pet: "布偶猫 栗子",
    service: "舒缓护毛",
    quote: "第一次洗完没有炸毛，到家还能自己去喝水吃饭，状态很松弛。",
    detail: "美容师提前问了怕吹风的位置，中间还发了护理照片，猫咪耳朵和脚底都处理得很干净。",
    rating: "5.0",
  },
  {
    name: "周先生",
    pet: "柴犬 豆包",
    service: "基础洗护",
    quote: "掉毛季终于不是一抱一身毛，吹干后毛根很蓬松。",
    detail: "之前去别处总是洗得很急，这里会先让它熟悉环境，洗完也给了换季梳毛建议。",
    rating: "4.9",
  },
  {
    name: "陈女士",
    pet: "比熊 奶盖",
    service: "洗剪造型",
    quote: "造型没有剪成模板脸，保留了它原本圆圆的表情。",
    detail: "修剪前会拿照片沟通长度，眼周和嘴边都很清爽，第二天拍照也还是好看的。",
    rating: "5.0",
  },
  {
    name: "王女士",
    pet: "金毛 Mango",
    service: "深层护毛",
    quote: "大狗洗护最怕敷衍，这次爪垫、耳朵和尾巴都照顾到了。",
    detail: "美容师两个人配合，烘干过程有分段休息，离店时还把皮肤泛红的位置标出来提醒观察。",
    rating: "4.9",
  },
  {
    name: "许先生",
    pet: "英短 小铁",
    service: "敏感护理",
    quote: "小铁胆子小，但这次没有一路缩在航空箱里。",
    detail: "低噪烘干和独立休息格很有用，前台也没有催流程，整个体验比较安心。",
    rating: "5.0",
  },
  {
    name: "赵女士",
    pet: "贵宾 咖啡",
    service: "洗剪造型",
    quote: "脚型修得特别利落，走路不打滑，身上的毛也没有剪塌。",
    detail: "会根据它的毛量调整长度，不是一刀切，护理记录里写得很细，下次沟通省心很多。",
    rating: "4.9",
  },
];

const checks = ["用品一宠一换", "毛巾高温消毒", "独立等待区域", "离店护理建议"];

function formatDateInput(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatChineseDate(dateValue: string) {
  const [year, month, day] = dateValue.split("-");

  return `${year}年${month}月${day}日`;
}

export default function Home() {
  const today = new Date();
  const currentYear = today.getFullYear();
  const todayValue = formatDateInput(today);
  const maxDateValue = `${currentYear + 2}-12-31`;
  const [visitDate, setVisitDate] = useState(todayValue);
  const [notice, setNotice] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  const showTestimonial = (index: number) => {
    setActiveTestimonial((index + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const pet = data.get("pet") || "宝贝";
    const slot = data.get("slot") || "所选时段";
    const dateValue = String(data.get("visitDate") || visitDate);
    const time = `${formatChineseDate(dateValue)} ${slot}`;

    setNotice(`${pet} 的预约已记录，前台会为你确认 ${time} 档期。`);
    form.reset();
    setVisitDate(todayValue);
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between gap-6 border-b border-line/80 bg-paper/90 px-[clamp(18px,5vw,72px)] backdrop-blur-2xl max-sm:min-h-16">
        <a
          className="flex items-center gap-3 whitespace-nowrap font-extrabold max-sm:text-[15px]"
          href="#top"
          aria-label="沐爪宠物洗护首页"
        >
          <span className="grid h-[42px] w-[42px] place-items-center rounded-xl bg-mint text-white shadow-[0_10px_24px_rgba(60,141,122,0.24)] max-sm:h-[38px] max-sm:w-[38px]">
            <PawIcon />
          </span>
          沐爪宠物洗护
        </a>
        <nav
          className="flex items-center gap-[clamp(12px,2vw,28px)] text-[15px] text-[#44515f] max-lg:hidden"
          aria-label="主导航"
        >
          {[
            ["服务", "#services"],
            ["环境", "#interior"],
            ["价目", "#pricing"],
            ["评价", "#testimonials"],
            ["护理标准", "#team"],
            ["到店", "#visit"],
          ].map(([label, href]) => (
            <a
              key={href}
              className="border-b-2 border-transparent py-1.5 hover:border-mint hover:text-mint-dark"
              href={href}
            >
              {label}
            </a>
          ))}
          <a className={buttonClass("bg-ink text-white")} href="#book">
            立即预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section
          className="relative grid min-h-[calc(100vh-72px)] items-end overflow-hidden bg-[#273833] max-sm:min-h-0"
          aria-label="沐爪宠物洗护预约"
        >
          <div className="absolute inset-0 scale-[1.02]">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=2200&q=82"
              alt=""
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,29,26,0.86),rgba(20,29,26,0.46)_48%,rgba(20,29,26,0.12))]" />
          </div>

          <div className="relative mx-auto grid w-[min(1180px,calc(100%-36px))] grid-cols-[minmax(0,1.06fr)_minmax(320px,430px)] gap-[clamp(28px,4vw,58px)] py-[86px] pb-[54px] max-lg:grid-cols-1 max-lg:pt-[58px] max-sm:w-[min(100%-28px,1180px)] max-sm:py-12 max-sm:pb-7">
            <div className="self-center text-white">
              <div className="mb-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#d9f1e9] before:h-0.5 before:w-7 before:bg-sun before:content-['']">
                小型犬 · 猫咪 · 中大型犬洗护
              </div>
              <h1 className="m-0 max-w-[760px] text-[clamp(44px,7vw,82px)] font-extrabold leading-[1.02]">
                把洗澡这件小事，做得温柔又干净。
              </h1>
              <p className="my-[22px] mb-8 max-w-[620px] text-[clamp(17px,2vw,21px)] text-white/85 max-sm:mb-6">
                独立洗护间、低噪烘干、皮毛状态记录。沐爪为每只宠物安排合适水温、用品和护理节奏。
              </p>
              <div className="flex flex-wrap gap-3">
                <a className={buttonClass("bg-ink text-white")} href="#book">
                  预约今日档期
                </a>
                <a
                  className={buttonClass(
                    "border border-line bg-white text-ink hover:bg-[#f7f8f8]",
                  )}
                  href="#pricing"
                >
                  查看套餐
                </a>
              </div>
              <div
                className="mt-[46px] grid max-w-[650px] grid-cols-3 gap-3.5 max-sm:grid-cols-1"
                aria-label="门店数据"
              >
                {[
                  ["4.9", "顾客评分"],
                  ["30min", "预留适应时间"],
                  ["1v1", "专属美容师"],
                ].map(([value, label]) => (
                  <div
                    key={value}
                    className="border-l-[3px] border-sun bg-white/10 px-[18px] py-4 text-white/80 backdrop-blur-xl max-sm:px-3.5 max-sm:py-[13px]"
                  >
                    <strong className="block text-[26px] leading-[1.1] text-white">
                      {value}
                    </strong>
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <form
              className="self-end rounded-lg bg-white/95 p-6 shadow-soft max-lg:self-auto"
              id="book"
              onSubmit={handleSubmit}
            >
              <h2 className="m-0 text-[clamp(26px,3vw,42px)] font-extrabold leading-[1.15]">
                快速预约
              </h2>
              <p className="mb-[18px] mt-2 text-muted">提交后前台会按所选时间回电确认。</p>
              <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                <Field label="宠物昵称">
                  <input name="pet" placeholder="例如：糯米" required type="text" />
                </Field>
                <Field label="宠物类型">
                  <select name="type" required defaultValue="">
                    <option value="">请选择</option>
                    <option>猫咪</option>
                    <option>小型犬</option>
                    <option>中大型犬</option>
                  </select>
                </Field>
                <Field label="手机号">
                  <input name="phone" placeholder="用于确认预约" required type="tel" />
                </Field>
                <Field className="col-span-full" label="到店时间">
                  <input
                    aria-label="选择到店日期"
                    max={maxDateValue}
                    min={todayValue}
                    name="visitDate"
                    onChange={(event) => setVisitDate(event.target.value)}
                    required
                    type="date"
                    value={visitDate}
                  />
                </Field>
                <Field label="时间段">
                  <select name="slot" required defaultValue="">
                    <option value="">请选择</option>
                    <option>10:00-12:00</option>
                    <option>14:00-16:00</option>
                    <option>18:00-20:00</option>
                  </select>
                </Field>
                <Field className="col-span-full" label="备注">
                  <textarea
                    name="note"
                    placeholder="怕水、打结、皮肤敏感等都可以提前说明"
                  />
                </Field>
              </div>
              <button className={buttonClass("mt-3.5 w-full bg-mint text-white")} type="submit">
                提交预约
              </button>
              <p className="m-0 mt-3 min-h-6 text-sm font-bold text-mint-dark" role="status">
                {notice}
              </p>
            </form>
          </div>
        </section>

        <Section id="services" background="bg-paper">
          <SectionTitle
            title="不赶时间的洗护流程"
            description="每个步骤都围绕宠物舒适度安排，从进店适应到离店回访，都有清晰记录。"
          />
          <div className="mx-auto grid w-[min(1100px,100%)] grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {services.map((service) => (
              <article
                className="min-h-[258px] rounded-lg border border-line bg-white p-6 shadow-[0_10px_28px_rgba(31,41,51,0.06)]"
                key={service.title}
              >
                <span
                  className={`mb-5 grid h-[46px] w-[46px] place-items-center rounded-xl text-white ${service.colorClass}`}
                  aria-hidden="true"
                >
                  {service.icon}
                </span>
                <h3 className="mb-2.5 mt-0 text-[21px] font-extrabold leading-tight">
                  {service.title}
                </h3>
                <p className="m-0 text-muted">{service.description}</p>
                <ul className="m-0 mt-[18px] list-none p-0 text-sm text-[#475467]">
                  {service.items.map((item) => (
                    <li className="mt-2 flex gap-2 before:font-black before:text-mint before:content-['✓']" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="interior" background="bg-white">
          <SectionTitle
            title="店内环境"
            description="三个空间分区各司其职，接待、洗护和休息都保持安静、明亮、洁净的高端护理氛围。"
          />
          <div className="relative mx-auto w-[min(1100px,100%)] overflow-hidden rounded-lg bg-[#111827] shadow-soft">
            <div
              className="absolute left-[clamp(20px,4vw,46px)] top-[clamp(18px,3vw,30px)] z-10 flex gap-2"
              aria-label="切换店内环境图片"
            >
              {slides.map((slide, index) => (
                <button
                  className={`h-1 w-[38px] rounded-full border-0 p-0 ${
                    index === activeSlide ? "bg-white" : "bg-white/40"
                  }`}
                  key={slide.title}
                  type="button"
                  aria-label={`查看${slide.title}`}
                  onClick={() => showSlide(index)}
                />
              ))}
            </div>
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slides.map((slide) => (
                <article
                  className="relative min-h-[540px] flex-[0_0_100%] isolate after:absolute after:inset-0 after:z-[1] after:bg-[linear-gradient(0deg,rgba(17,24,39,0.72),rgba(17,24,39,0.06)_58%)] max-lg:min-h-[420px] max-sm:min-h-[280px]"
                  key={slide.title}
                >
                  <img
                    className="absolute inset-0 h-full w-full object-cover"
                    src={slide.src}
                    alt={slide.alt}
                  />
                  <div className="absolute bottom-[clamp(20px,4vw,42px)] left-[clamp(20px,4vw,46px)] right-[clamp(20px,4vw,46px)] z-[2] max-w-[560px] text-white">
                    <span className="mb-2.5 inline-flex text-sm font-extrabold text-[#d9f1e9]">
                      {slide.eyebrow}
                    </span>
                    <h3 className="mb-2 mt-0 text-[clamp(26px,4vw,42px)] font-extrabold leading-[1.15]">
                      {slide.title}
                    </h3>
                    <p className="m-0 text-white/80">{slide.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="absolute bottom-[clamp(16px,3vw,30px)] right-[clamp(16px,3vw,30px)] z-10 flex items-center gap-2.5 max-sm:bottom-auto max-sm:top-4">
              <CarouselButton label="上一张" onClick={() => showSlide(activeSlide - 1)}>
                <path d="m15 18-6-6 6-6" />
              </CarouselButton>
              <CarouselButton label="下一张" onClick={() => showSlide(activeSlide + 1)}>
                <path d="m9 18 6-6-6-6" />
              </CarouselButton>
            </div>
          </div>
        </Section>

        <div className="mx-auto grid w-[min(1180px,calc(100%-36px))] grid-cols-[1.1fr_0.9fr] gap-[18px] max-lg:grid-cols-1" aria-label="洗护环境照片">
          <div className="min-h-[560px] overflow-hidden rounded-lg bg-line max-lg:min-h-[420px] max-sm:min-h-[280px]">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=1100&q=80"
              alt="美容师为宠物犬梳理毛发"
            />
          </div>
          <div className="grid grid-rows-2 gap-[18px]">
            {[
              [
                "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
                "洗护后干净放松的宠物犬",
              ],
              [
                "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=80",
                "猫咪护理前的状态观察",
              ],
            ].map(([src, alt]) => (
              <div className="min-h-[271px] overflow-hidden rounded-lg bg-line max-sm:min-h-[280px]" key={src}>
                <img className="h-full w-full object-cover" src={src} alt={alt} />
              </div>
            ))}
          </div>
        </div>

        <Section id="pricing" background="bg-soft">
          <SectionTitle
            title="清楚透明的套餐"
            description="价格会根据体型、毛量、打结情况微调，到店评估后再开始服务。"
          />
          <div className="mx-auto grid w-[min(1100px,100%)] grid-cols-3 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {prices.map((price) => (
              <article
                className={`relative min-h-[360px] rounded-lg border bg-white p-7 ${
                  price.featured
                    ? "border-mint shadow-[0_18px_46px_rgba(60,141,122,0.16)]"
                    : "border-mint-dark/15"
                }`}
                key={price.title}
              >
                <span className="mb-[18px] inline-flex rounded-full bg-[#dff2eb] px-2.5 py-1 text-[13px] font-extrabold text-mint-dark">
                  {price.tag}
                </span>
                <h3 className="mb-2.5 mt-0 text-[21px] font-extrabold leading-tight">
                  {price.title}
                </h3>
                <p className="m-0 text-muted">{price.description}</p>
                <div className="my-[22px] text-[42px] font-black leading-none">
                  {price.amount}
                  <span className="text-[15px] font-semibold text-muted"> 起</span>
                </div>
                <ul className="m-0 list-none p-0 text-[#475467]">
                  {price.items.map((item) => (
                    <li className="border-t border-[#edf0f2] py-2.5" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="testimonials" background="bg-white">
          <SectionTitle
            title="主人们的真实反馈"
            description="从怕水的小猫到毛量很大的大狗，每次评价都帮我们把护理流程调得更细一点。"
          />
          <div className="mx-auto grid w-[min(1100px,100%)] grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] gap-[18px] max-lg:grid-cols-1">
            <div className="rounded-lg bg-ink p-[clamp(24px,4vw,38px)] text-white">
              <span className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-extrabold text-[#d9f1e9]">
                近 30 天复购反馈
              </span>
              <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                {[
                  ["98%", "主人愿意推荐"],
                  ["4.9", "平均服务评分"],
                  ["36h", "护理后回访窗口"],
                  ["1v1", "单宠护理记录"],
                ].map(([value, label]) => (
                  <div className="border border-white/15 bg-white/10 p-4" key={label}>
                    <strong className="block text-[34px] leading-none text-white">{value}</strong>
                    <span className="mt-2 block text-sm text-white/68">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-lg border border-line bg-paper p-[clamp(20px,3vw,30px)] shadow-[0_12px_34px_rgba(31,41,51,0.06)]">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
                aria-live="polite"
              >
                {testimonials.map((testimonial) => (
                  <article className="min-h-[300px] flex-[0_0_100%] pr-1" key={`${testimonial.name}-${testimonial.pet}`}>
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div>
                        <span className="mb-2 inline-flex rounded-full bg-[#dff2eb] px-2.5 py-1 text-[13px] font-extrabold text-mint-dark">
                          {testimonial.service}
                        </span>
                        <h3 className="m-0 text-[clamp(24px,3vw,36px)] font-extrabold leading-[1.16]">
                          “{testimonial.quote}”
                        </h3>
                      </div>
                      <div className="grid h-[64px] w-[64px] flex-none place-items-center rounded-lg bg-sun text-center font-black text-[#5b4120]">
                        {testimonial.rating}
                      </div>
                    </div>
                    <p className="m-0 max-w-[720px] text-[17px] leading-8 text-[#475467]">
                      {testimonial.detail}
                    </p>
                    <div className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-mint text-lg font-black text-white">
                        {testimonial.name.slice(0, 1)}
                      </span>
                      <div>
                        <strong className="block text-ink">{testimonial.name}</strong>
                        <span className="text-sm text-muted">{testimonial.pet}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 max-sm:grid">
                <div className="flex gap-2" aria-label="切换客户评价">
                  {testimonials.map((testimonial, index) => (
                    <button
                      className={`h-2.5 rounded-full border-0 p-0 transition-all ${
                        index === activeTestimonial ? "w-9 bg-mint" : "w-2.5 bg-mint/25"
                      }`}
                      key={`${testimonial.name}-dot`}
                      type="button"
                      aria-label={`查看${testimonial.name}的评价`}
                      onClick={() => showTestimonial(index)}
                    />
                  ))}
                </div>
                <div className="flex gap-2.5">
                  <CarouselButton label="上一条评价" onClick={() => showTestimonial(activeTestimonial - 1)}>
                    <path d="m15 18-6-6 6-6" />
                  </CarouselButton>
                  <CarouselButton label="下一条评价" onClick={() => showTestimonial(activeTestimonial + 1)}>
                    <path d="m9 18 6-6-6-6" />
                  </CarouselButton>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="team">
          <div className="mx-auto grid w-[min(1100px,100%)] grid-cols-[minmax(300px,0.85fr)_minmax(0,1fr)] items-center gap-[clamp(28px,5vw,72px)] max-lg:grid-cols-1">
            <div className="min-h-[520px] overflow-hidden rounded-lg shadow-soft max-lg:min-h-[420px] max-sm:min-h-[280px]">
              <img
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=1000&q=82"
                alt="宠物洗护门店工作人员抱着宠物犬"
              />
            </div>
            <div className="grid gap-[18px]">
              <h2 className="m-0 text-[clamp(26px,3vw,42px)] font-extrabold leading-[1.15]">
                美容师先观察，再动手。
              </h2>
              <p className="m-0 text-muted">
                我们会记录每次洗护时的皮肤、耳朵、爪垫和毛结情况。遇到明显异常会提醒主人及时处理，不把护理做成流水线。
              </p>
              <div className="mt-2 grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                {checks.map((check) => (
                  <div
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-white p-3.5 font-bold before:grid before:h-6 before:w-6 before:flex-none before:place-items-center before:rounded-full before:bg-mint before:text-sm before:text-white before:content-['✓']"
                    key={check}
                  >
                    {check}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="visit">
          <div className="mx-auto grid w-[min(1180px,100%)] grid-cols-[minmax(260px,360px)_minmax(0,1fr)] gap-[clamp(20px,3vw,34px)] rounded-lg bg-ink p-[clamp(22px,3vw,38px)] text-white max-lg:grid-cols-1">
            <div className="flex flex-col justify-center">
              <h2 className="m-0 text-[clamp(26px,3vw,42px)] font-extrabold leading-[1.15]">
                到店信息
              </h2>
              <p className="m-0 mt-2 text-white/75">
                建议提前 10 分钟到店，让宠物熟悉环境。首次到店可带常用零食或玩具。
              </p>
              <div className="mt-[26px] grid gap-3.5">
                {[
                  ["地址", "上海市闵行区东川路666号"],
                  ["营业", "周一至周日 10:00 - 20:00"],
                  ["电话", "021-6688-0927"],
                  ["联系人", "李先生"],
                ].map(([label, value]) => (
                  <div className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 text-white/90" key={label}>
                    <strong className="block text-white">{label}</strong>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[420px] overflow-hidden rounded-lg bg-[#f8efe1] text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,0.42)] max-lg:min-h-[360px] max-sm:min-h-[300px]" aria-label="上海市闵行区东川路666号真实地图">
              <iframe
                className="absolute inset-0 h-full w-full border-0"
                title="上海市闵行区东川路666号真实地图"
                src={mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-4 left-4 z-[2] max-w-[min(330px,calc(100%-32px))] rounded-lg border border-mint-dark/15 bg-white/90 p-3.5 shadow-[0_14px_34px_rgba(31,41,51,0.16)] backdrop-blur-xl">
                <strong className="mb-1 block text-[17px] text-mint-dark">真实地图定位</strong>
                <p className="mb-3 mt-0 text-sm text-[#475467]">上海市闵行区东川路666号</p>
                <div className="flex flex-wrap gap-2">
                  <MapLink href={amapUrl}>高德地图</MapLink>
                  <MapLink href={mapUrl}>百度地图</MapLink>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer className="flex items-center justify-between gap-[18px] border-t border-line bg-white px-[clamp(18px,5vw,72px)] py-[26px] text-sm text-muted max-sm:grid">
        <span>© 2026 沐爪宠物洗护</span>
        <span>用耐心照顾每一只湿漉漉的小朋友</span>
      </footer>
    </>
  );
}

function Section({
  children,
  id,
  background = "bg-paper",
}: {
  children: ReactNode;
  id?: string;
  background?: string;
}) {
  return (
    <section className={`${background} px-[clamp(18px,5vw,72px)] py-[clamp(62px,8vw,104px)]`} id={id}>
      {children}
    </section>
  );
}

function SectionTitle({ title, description }: { title: string; description: string }) {
  return (
    <div className="mx-auto mb-[34px] flex w-[min(1100px,100%)] items-end justify-between gap-[26px] max-sm:grid max-sm:gap-3">
      <h2 className="m-0 text-[clamp(26px,3vw,42px)] font-extrabold leading-[1.15]">
        {title}
      </h2>
      <p className="m-0 max-w-[490px] text-[17px] text-muted">{description}</p>
    </div>
  );
}

function Field({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <label className={`grid gap-1.5 text-[13px] font-bold text-[#465260] ${className}`}>
      {label}
      {children}
    </label>
  );
}

function CarouselButton({
  children,
  label,
  onClick,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-[#111827]/50 text-white backdrop-blur-xl hover:bg-[#111827]/80"
      type="button"
      aria-label={label}
      onClick={onClick}
    >
      <svg className="h-5 w-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24">
        {children}
      </svg>
    </button>
  );
}

function MapLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <a
      className="inline-flex min-h-9 items-center rounded-md bg-mint px-3 text-sm font-extrabold text-white hover:bg-mint-dark"
      href={href}
      target="_blank"
      rel="noopener"
    >
      {children}
    </a>
  );
}

function buttonClass(extra: string) {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-md border-0 px-[18px] font-bold transition hover:-translate-y-px hover:bg-[#111827] hover:shadow-[0_10px_26px_rgba(31,41,51,0.2)] ${extra}`;
}

function iconClass() {
  return "h-[22px] w-[22px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]";
}

function PawIcon() {
  return (
    <svg className={iconClass()} viewBox="0 0 24 24">
      <path d="M12 12c2.8 0 5 2 5 4.3 0 1.6-1.2 2.7-2.8 2.7-.9 0-1.4-.3-2.2-.3s-1.3.3-2.2.3C8.2 19 7 17.9 7 16.3 7 14 9.2 12 12 12Z" />
      <path d="M7.5 10.4c-1.2.3-2.4-.8-2.7-2.3S5.2 5 6.4 4.7s2.4.8 2.7 2.3-.4 3.1-1.6 3.4Z" />
      <path d="M16.5 10.4c1.2.3 2.4-.8 2.7-2.3s-.4-3.1-1.6-3.4-2.4.8-2.7 2.3.4 3.1 1.6 3.4Z" />
      <path d="M11.8 8.2c-1.1 0-2-1.2-2-2.7s.9-2.7 2-2.7 2 1.2 2 2.7-.9 2.7-2 2.7Z" />
    </svg>
  );
}

function BasicCleanIcon() {
  return (
    <svg className={iconClass()} viewBox="0 0 24 24">
      <path d="M4 13h16" />
      <path d="M7 8h10" />
      <path d="M8 18h8" />
      <path d="M12 3v18" />
    </svg>
  );
}

function DeepCareIcon() {
  return (
    <svg className={iconClass()} viewBox="0 0 24 24">
      <path d="M5 12c5-8 9-8 14 0" />
      <path d="M5 12c5 8 9 8 14 0" />
      <path d="M12 7v10" />
    </svg>
  );
}

function GroomIcon() {
  return (
    <svg className={iconClass()} viewBox="0 0 24 24">
      <path d="M7 3h10l1 6-6 12L6 9l1-6Z" />
      <path d="M7 9h10" />
    </svg>
  );
}

function SensitiveIcon() {
  return (
    <svg className={iconClass()} viewBox="0 0 24 24">
      <path d="M4 15c3-6 13-6 16 0" />
      <path d="M6 17h12" />
      <path d="M9 20h6" />
      <path d="M12 4v6" />
      <path d="m9 7 3-3 3 3" />
    </svg>
  );
}
