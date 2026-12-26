import Image from "next/image";

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/brand/yb-mark.png"
        alt=""
        width={54}
        height={34}
        className={`h-[34px] w-[54px] shrink-0 object-contain ${inverse ? "brightness-0 invert" : "brand-mark"}`}
        priority
      />
      <span className={`brand-wordmark text-2xl font-extrabold tracking-[-0.03em] ${inverse ? "text-white" : "text-slate-900"}`}>
        YASSINE<span className={inverse ? "text-sky-100" : "text-sky-600"}>.</span>
      </span>
    </span>
  );
}
