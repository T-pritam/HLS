import Logo from './Logo';

/**
 * Small logo, top left. Not sticky, no menu and, on /sip, no link: the page
 * leads only to the booking. The legal pages pass `href` to link back.
 * `tone="dark"` is for the navy hero on /sip.
 */
export default function Header({ href, tone = 'light' }) {
  const dark = tone === 'dark';
  const logo = (
    <Logo tone={dark ? 'dark' : 'light'} priority className={`block ${dark ? 'w-[80px]' : 'w-[72px]'} [&_img]:w-full`} />
  );
  return (
    <header className={`pt-[env(safe-area-inset-top)] ${dark ? 'sip-header-dark' : ''}`}>
      <div className={`${dark ? 'sip-hero-grid' : 'sip-col'} pb-1 pt-3`}>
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
