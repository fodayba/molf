/** The foundation's mark beside a serif name. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? 'text-paper' : 'text-ink'}`}>
      <img src="/images/logo/mol-mark-160.png" alt="" width={40} height={36} className="h-9 w-10 shrink-0 object-contain" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem]">Make Our Leaders</span>
        <span className={`mt-1 text-[0.58rem] font-medium tracking-[0.32em] uppercase ${light ? 'text-paper/50' : 'text-muted'}`}>
          Foundation
        </span>
      </span>
    </span>
  )
}
