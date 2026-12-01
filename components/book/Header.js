import Logo from './Logo';

/**
 * Small logo, top left. Not sticky, no menu and, on /sip, no link: the page
 * leads only to the booking. The legal pages pass `href` to link back.
 */
export default function Header({ href }) {
  const logo = <Logo tone="light" priority className="block w-[72px] [&_img]:w-full" />;
  return (
    <header className="pt-[env(safe-area-inset-top)]">
      <div className="sip-col pb-1 pt-3">
        {href ? (
          <a href={href} className="-m-2 inline-block p-2" aria-label="HIM LIFE SCHOOL">
            {logo}
          </a>
        ) : (
          logo
        )}
      </div>
    </header>
  );
}
