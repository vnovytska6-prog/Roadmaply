const links = [
  ["Product", "#product"],
  ["How it works", "#how-it-works"],
  ["Features", "#features"],
  ["Resources", "#planner"]
];

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-[1240px] flex-col gap-5 px-5 pb-9 pt-4 text-sm text-slate-500 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-base font-black text-slate-950 dark:text-white">Roadmaply</p>
        <p className="mt-1">Study smarter. Build proof. Move forward.</p>
      </div>
      <div className="flex flex-wrap gap-4 font-bold">
        {links.map(([label, href]) => (
          <a key={label} href={href} className="transition hover:text-teal-700 dark:hover:text-teal-300">
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
