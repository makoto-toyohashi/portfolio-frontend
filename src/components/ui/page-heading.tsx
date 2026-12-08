type Props = { title: string; description: string; id?: string };

export function PageHeading({ title, description, id }: Props) {
  return (
    <div className="w-full min-w-0">
      <h1 id={id} className="text-3xl font-bold text-[#44344f]">
        {title}<span aria-hidden="true" className="text-pink-500">.</span>
      </h1>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
