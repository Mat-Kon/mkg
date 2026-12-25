import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useT } from "@/i18n/context";
import { findWork } from "@/data/works";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import styles from "./index.module.scss";
import { Seo } from "@/components/Seo";
import { ContactCta } from "@/components/ContactCta";

const SITE_URL = "https://mkbalkon.ru";
const TARGET_SLUG = "balkon-pod-klyuch";

const FAQ = [
  {
    q: "Сколько стоит балкон под ключ в Ростове-на-Дону?",
    a: "Стоимость зависит от площади и набора работ. Остекление — от 1 500 ₽/м², отделка стен ПВХ — от 1 500 ₽/м², пол чистовой — от 3 000 ₽/м². Точная цена — после бесплатного замера.",
  },
  {
    q: "Сколько дней делается балкон под ключ?",
    a: "Стандартный балкон 3–5 дней: 1–2 дня остекление и монтаж, 2–3 дня отделка и электрика.",
  },
  {
    q: "Какая гарантия на работы?",
    a: "Гарантия 1 год на все виды работ. На фурнитуру и стеклопакеты — гарантия производителя.",
  },
  {
    q: "Замер платный?",
    a: "Замер и расчёт стоимости бесплатные. Выезд по Ростову-на-Дону и Аксаю.",
  },
  {
    q: "Работаете ли зимой?",
    a: "Да. Остекление и монтаж выполняем круглый год. Отделочные работы с ПВХ и МДФ также возможны зимой при температуре не ниже −5 °C.",
  },
  {
    q: "Что входит в «балкон под ключ»?",
    a: "Остекление и монтаж, утепление, отделка стен и потолка (ПВХ/МДФ/вагонка), чистовой пол, плинтус, подоконник и отлив, электрика (проводка, розетки, свет).",
  },
];

export const WorkDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useT();
  const work = slug ? findWork(slug) : undefined;

  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!work) {
    return <NotFoundPage />;
  }

  const isTarget = work.slug === TARGET_SLUG;
  const active = work.images[activeIndex];
  const canonical = `${SITE_URL}/works/${work.slug}`;

  const pageTitle = isTarget
    ? "Балкон под ключ в Ростове-на-Дону — цена с установкой"
    : `${work.title[lang]} в Ростове-на-Дону`;

  const pageDescription = isTarget
    ? "Отделка и остекление балкона под ключ в Ростове-на-Дону и Аксае. Замер бесплатно, работа за 3–5 дней, гарантия 1 год. Цены от 1 500 ₽/м². Звоните: +7 (900) 130-60-69."
    : work.short[lang];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: work.title[lang],
    serviceType: work.title[lang],
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Матвеев Мастер",
      telephone: "+79001306069",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. 3-я Семейная, 4",
        addressLocality: "Ростов-на-Дону",
        postalCode: "344065",
        addressCountry: "RU",
      },
    },
    areaServed: [
      { "@type": "City", name: "Ростов-на-Дону" },
      { "@type": "City", name: "Аксай" },
    ],
    url: canonical,
    image: `${SITE_URL}${work.cover}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Работы",
        item: `${SITE_URL}/works`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: work.title[lang],
        item: canonical,
      },
    ],
  };

  const faqJsonLd = isTarget
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;

  const jsonLd = faqJsonLd
    ? [serviceJsonLd, breadcrumbJsonLd, faqJsonLd]
    : [serviceJsonLd, breadcrumbJsonLd];

  return (
    <>
      <Seo
        title={pageTitle}
        description={pageDescription}
        canonical={canonical}
        image={work.cover}
        type="article"
        jsonLd={jsonLd}
      />
      <div className={styles.page}>
        <div className={`container ${styles.breadcrumbs}`}>
          <Link to={("/works")} className={styles.backLink}>
            {t.workDetail.backLink}
          </Link>
        </div>

        <div className={styles.head}>
          <h1 className={styles.title}>
            {isTarget ? "Балкон под ключ в Ростове-на-Дону" : work.title[lang]}
          </h1>
          <p className={styles.short}>{work.short[lang]}</p>
        </div>

        <div className={`container ${styles.gallery}`}>
          <div className={styles.mainImageWrap}>
            <ImageWithFallback
              src={active.src}
              alt={active.alt[lang]}
              className={styles.mainImage}
              loading="eager"
            />
          </div>

          {work.images.length > 1 && (
            <div className={styles.thumbs}>
              {work.images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  className={`${styles.thumb} ${
                    i === activeIndex ? styles.thumbActive : ""
                  }`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`${work.title[lang]} — ${i + 1}`}
                >
                  <ImageWithFallback
                    src={img.src}
                    alt={img.alt[lang]}
                    className={styles.thumbImage}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.description}>
          <h2 className={styles.descTitle}>{t.workDetail.whatWasDone}</h2>
          <p className={styles.descText}>{work.description[lang]}</p>
        </div>

        {isTarget && (
          <>
            <section
              className={`container ${styles.description}`}
              aria-labelledby="what"
            >
              <h2 id="what" className={styles.descTitle}>
                Что входит в услугу «балкон под ключ»
              </h2>
              <ul>
                <li>
                  Демонтаж старого остекления и отделки (при необходимости)
                </li>
                <li>
                  Монтаж остекления — от 1 500 ₽/м² (простой) до 3 000 ₽/м²
                  (сложный)
                </li>
                <li>Монтаж крыши — 3 000 ₽/м²</li>
                <li>
                  Отделка стен: ПВХ/МДФ — от 1 500 ₽/м², вагонка — от 2 000 ₽/м²
                </li>
                <li>Отделка потолка ПВХ — от 1 500 ₽/м²</li>
                <li>Пол: черновой — от 2 000 ₽/м², чистовой — от 3 000 ₽/м²</li>
                <li>
                  Монтаж плинтуса — 250 ₽/м.п., подоконника — 500 ₽/м.п., отлива
                  — 500 ₽/м.п.
                </li>
                <li>
                  Электрика: проводка — 300 ₽/м.п., вывод кабеля — 1 000 ₽,
                  подключение точки — 500 ₽
                </li>
              </ul>
            </section>

            <section
              className={`container ${styles.description}`}
              aria-labelledby="faq"
            >
              <h2 id="faq" className={styles.descTitle}>
                Частые вопросы
              </h2>
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </section>
          </>
        )}

        <ContactCta title={t.workDetail.similarCta} text={t.workDetail.similarText}/>

      </div>
    </>
  );
};
