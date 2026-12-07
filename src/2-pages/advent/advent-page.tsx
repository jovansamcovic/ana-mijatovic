import { AdventCalendar, adventStyles as styles } from "@/src/3-widgets/advent-calendar";
import { Link } from "@/src/i18n/navigation";
import { CONTACT } from "@/src/6-shared/config";
import { MadeWithLove } from "@/src/6-shared/ui/made-with-love";

const BULBS = ["#E3B25B", "#F6EBDD", "#E3B25B", "#E86A4F"];

export function AdventPage() {
  return (
    <div className={styles.page}>
      <Decorations />

      <main id="sadrzaj" className="relative flex-1">
        <AdventCalendar />
      </main>

      <footer className="relative border-t border-[#f6ebdd]/15 px-5 py-7 text-center text-[13px] text-[#ead3c4]">
        <div className="mx-auto flex max-w-[460px] flex-col items-center gap-2">
          <Link href="/" className="text-[#f6ebdd] underline-offset-4 hover:underline">
            {CONTACT.name} · psihoterapija Kragujevac
          </Link>
          <MadeWithLove heartClassName={styles.heart} />
        </div>
      </footer>
    </div>
  );
}

function Decorations() {
  return (
    <>
      <svg className={styles.garland} viewBox="0 0 390 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10 18 Q 100 70 195 40 T 400 22" fill="none" stroke="#2E0C10" strokeWidth="1.5" />
        {[
          [30, 36], [72, 50], [114, 56], [156, 50], [198, 40], [240, 31], [282, 26], [324, 24], [366, 24],
        ].map(([cx, cy], i) => (
          <ellipse key={cx} className={styles.bulb} cx={cx} cy={cy} rx="5" ry="5" fill={BULBS[i % BULBS.length]} />
        ))}
      </svg>
      <svg className={styles.confetti} aria-hidden="true">
        <rect x="86%" y="132" width="9" height="4" rx="1" fill="#E86A4F" transform="rotate(-25)" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        <rect x="5%" y="46%" width="8" height="4" rx="1" fill="#F6EBDD" transform="rotate(-40)" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        <rect x="92%" y="54%" width="8" height="4" rx="1" fill="#E3B25B" transform="rotate(15)" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        <circle cx="25%" cy="150" r="2" fill="#F6EBDD" opacity="0.6" />
        <circle cx="92%" cy="38%" r="2" fill="#F6EBDD" opacity="0.6" />
        <circle cx="12%" cy="78%" r="2" fill="#F6EBDD" opacity="0.6" />
        <path d="M60 128 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#E3B25B" />
      </svg>
    </>
  );
}
