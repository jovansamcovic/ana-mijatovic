import { useTranslations } from "next-intl";

type Step = { title: string; text: string };

const em = (chunks: React.ReactNode) => <em className="text-amber">{chunks}</em>;

export default function Process() {
  const t = useTranslations("Process");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="kako-radimo" className="scroll-mt-[72px] bg-sand">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-12 px-5 py-20 sm:px-8 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
          <h2 className="m-0 font-serif text-[clamp(44px,5.4vw,88px)] leading-[0.95] font-normal tracking-[-0.03em]">
            {t.rich("title", { em })}
          </h2>
          <p className="m-0 max-w-[340px] text-[17px] font-light">{t("lead")}</p>
        </div>

        <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-[24px] bg-ivory p-7">
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-full bg-forest font-serif text-[22px] text-ivory"
              >
                {index + 1}
              </span>
              <h3 className="m-0 font-serif text-[30px] leading-[1.05] font-normal">{step.title}</h3>
              <p className="m-0 text-[16px] font-light">{step.text}</p>
            </li>
          ))}
        </ol>

        <p className="m-0 max-w-[760px] font-serif text-[clamp(22px,2vw,28px)] leading-[1.3] italic">{t("note")}</p>
      </div>
    </section>
  );
}
