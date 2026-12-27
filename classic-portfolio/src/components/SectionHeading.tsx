type Props = { id: string; index: string; title: string; note?: string }

export default function SectionHeading({ id, index, title, note }: Props) {
  return (
    <div className="grid gap-4 border-t border-line pt-6 lg:grid-cols-12 lg:gap-12">
      <p className="label text-muted lg:col-span-2">{index}</p>
      <div className="lg:col-span-10">
        <h2 id={id} className="text-[clamp(2.6rem,7vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
          {title}
        </h2>
        {note && <p className="mt-4 max-w-[40rem] text-muted">{note}</p>}
      </div>
    </div>
  )
}
