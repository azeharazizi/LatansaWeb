import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProgramItem } from "@/data/programs";

export function ProgramCard({ program }: { program: ProgramItem }) {
  return (
    <Link
      href={`/program#${program.id}`}
      className="group flex flex-col justify-between rounded-[28px] bg-white border border-border-soft overflow-hidden shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
    >
      <div>
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-mint-tint">
          <Image
            src={program.image}
            alt={program.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute top-3.5 left-3.5">
            <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-xs font-bold text-forest shadow-xs">
              {program.badge}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <h3 className="text-xl sm:text-2xl font-extrabold text-deep group-hover:text-emerald transition-colors">
            {program.shortTitle}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-charcoal/80 leading-relaxed">
            {program.homeDescription}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1">
        <span className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-emerald group-hover:text-forest transition-colors">
          <span>{program.homeCta}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}
