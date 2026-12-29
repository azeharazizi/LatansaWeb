import { ScrollReveal } from "./MotionPrimitives";
import { WhatsAppButton } from "./WhatsAppButton";
import { BotanicalLeaf } from "./OrganicShapes";

export function AdmissionCTA() {
  return (
    <section className="relative bg-cream pt-6 sm:pt-10">
      {/* Large Deep-Green Curved CTA Section matching Mockup */}
      <div className="relative overflow-hidden bg-forest text-white">
        {/* Smooth Top Wave into Forest Green */}
        <div
          aria-hidden="true"
          className="pointer-events-none w-full overflow-hidden leading-none bg-cream"
        >
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-9 sm:h-12 block"
          >
            <path
              d="M0 14C360 60 720 56 1080 20C1250 4 1365 8 1440 18V60H0V14Z"
              fill="#075C36"
            />
          </svg>
        </div>

        {/* Decorative Botanical Foliage matching Mockup Corners */}
        <BotanicalLeaf className="pointer-events-none absolute -bottom-3 -left-4 h-24 w-24 sm:h-32 sm:w-32 text-leaf/45 rotate-12" />
        <BotanicalLeaf className="pointer-events-none absolute -bottom-3 -right-4 h-24 w-24 sm:h-32 sm:w-32 text-leaf/45 -scale-x-100 -rotate-12" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-snug">
                  Yuk, bergabung bersama keluarga besar Latansa!
                </h2>
                <p className="text-sm sm:text-base text-lime/90 leading-relaxed">
                  Daftarkan putra-putri Anda sekarang dan wujudkan masa depan terbaik mereka.
                </p>
              </div>

              <div className="shrink-0">
                <WhatsAppButton
                  label="Hubungi Kami di WhatsApp"
                  topic="admission"
                  variant="light"
                  size="lg"
                  showArrow
                  className="w-full md:w-auto"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Seamless Wave Transition into Deep Green Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none w-full overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 44"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-6 sm:h-9 block"
          >
            <path
              d="M0 22C420 44 1020 0 1440 22V44H0V22Z"
              fill="#064B2D"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
