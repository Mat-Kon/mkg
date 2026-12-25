import { useState } from "react";
import { SERVICES, type Service, type ServiceCategory } from "@/data/services";
import { formatPrice } from "@/utils/format";
import { useT } from "@/i18n/context";
import { CategoryIcon } from "@/components/CategoryIcon";
import styles from "./index.module.scss";
import { Seo } from "@/components/Seo";
import { ContactCta } from "@/components/ContactCta";

const CATEGORY_ORDER: ServiceCategory[] = [
  "osteklenie",
  "remont",
  "otdelka",
  "electrika",
  "dop",
];

const groupByCategory = (): Record<ServiceCategory, Service[]> => {
  const grouped = {
    osteklenie: [],
    remont: [],
    otdelka: [],
    electrika: [],
    dop: [],
  } as Record<ServiceCategory, Service[]>;

  SERVICES.forEach((s) => {
    grouped[s.category].push(s);
  });

  return grouped;
};

export const ServicesPage = () => {
  const { t, lang } = useT();
  const grouped = groupByCategory();

  const [open, setOpen] = useState<Record<ServiceCategory, boolean>>({
    osteklenie: true,
    remont: false,
    otdelka: false,
    electrika: false,
    dop: false,
  });

  const toggle = (cat: ServiceCategory) => {
    setOpen((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  return (
    <>
      <Seo title={t.services.title} description={t.services.subtitle} />
      <div className={styles.page}>
        <div className={`container ${styles.head}`}>
          <h1 className={styles.title}>{t.services.title}</h1>
          <p className={styles.subtitle}>{t.services.subtitle}</p>
        </div>

        <div className={`container ${styles.categories}`}>
          {CATEGORY_ORDER.map((cat) => {
            const items = grouped[cat];
            if (items.length === 0) return null;
            const isOpen = open[cat];

            return (
              <section key={cat} className={styles.category}>
                <button
                  type="button"
                  className={styles.categoryHeader}
                  onClick={() => toggle(cat)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.categoryIcon}>
                    <CategoryIcon category={cat} />
                  </span>
                  <span className={styles.categoryTitle}>
                    {t.services.categories[cat]}
                  </span>
                  <span className={styles.categoryCount}>{items.length}</span>
                  <span
                    className={`${styles.categoryChevron} ${
                      isOpen ? styles.categoryChevronOpen : ""
                    }`}
                    aria-hidden
                  >
                    ▾
                  </span>
                </button>

                {isOpen && (
                  <div className={styles.list}>
                    {items.map((s) => (
                      <div key={s.id} className={styles.row}>
                        <div className={styles.rowName}>{s.name[lang]}</div>
                        <div className={styles.rowUnit}>{s.unit}</div>
                        <div className={styles.rowPrice}>
                          {formatPrice(s.price)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          <div className={styles.note}>
            <strong>{t.services.note.split(":")[0]}:</strong>
            {t.services.note.split(":").slice(1).join(":")}
          </div>

          <ContactCta title={t.services.ctaTitle} text={t.services.ctaText}/>
            
        </div>
      </div>
    </>
  );
};
