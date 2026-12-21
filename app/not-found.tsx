import { PillLink } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <section className="max-w-[900px] mx-auto px-6 py-28 text-center">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#908c85]">
        404 · Page Not Found
      </p>
      <h1 className="font-display text-5xl sm:text-6xl text-[#333738] uppercase mt-3">
        Lost in the Dunes
      </h1>
      <p className="text-sm text-[#6b6864] mt-4 max-w-md mx-auto leading-relaxed">
        The piece or collection you are looking for has moved or is no longer available. Explore our current seasonal capsules below.
      </p>
      <div className="mt-8 flex items-center justify-center gap-3.5">
        <PillLink href="/collections/men" variant="outline">
          Shop Men
        </PillLink>
        <PillLink href="/collections/women" variant="dark">
          Shop Women
        </PillLink>
      </div>
    </section>
  );
}
