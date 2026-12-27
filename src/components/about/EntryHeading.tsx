interface EntryHeadingProps {
  title: string
  organization: string
  date: string
}

export function EntryHeading({ title, organization, date }: EntryHeadingProps) {
  return (
    <>
      <strong className="block font-display text-[1.08rem] font-semibold text-ink leading-snug">
        {title}
      </strong>
      <span className="block text-[0.95rem] text-body">
        {organization}, <span className="text-[0.88rem] text-soft tabular-nums">{date}</span>
      </span>
    </>
  )
}
