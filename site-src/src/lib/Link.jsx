// Plain links: every page is a static HTML file.
export function Link({ to, hash, onClick, children, ...rest }) {
  const href = hash ? `${to}#${hash}` : to;
  const handle = (e) => {
    onClick?.(e);
    if (to === "/" && !hash && window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0 });
    }
  };
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
