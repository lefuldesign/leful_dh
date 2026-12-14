// Adapter so the ported legacy pages (written for react-router) run on TanStack Router.
import { Link as TLink, useLocation as useTLocation, useNavigate as useTNavigate } from "@tanstack/react-router";
import { forwardRef, type AnchorHTMLAttributes } from "react";

type LegacyLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; state?: unknown; replace?: boolean };

export const Link = forwardRef<HTMLAnchorElement, LegacyLinkProps>(({ to, state, replace, ...rest }, ref) => {
  if (to.startsWith("#")) return <a ref={ref} href={to} {...rest} />;
  if (/^(https?:|mailto:|tel:)/.test(to)) return <a ref={ref} href={to} {...rest} />;
  const [path, hash] = to.split("#");
  const extra = hash ? { hash } : {};
  const st = state === undefined ? {} : { state: state as never };
  const rep = replace ? { replace } : {};
  return <TLink ref={ref} to={(path || "/") as never} {...extra} {...st} {...rep} {...(rest as object)} />;
});
Link.displayName = "LegacyLink";

export function useLocation() {
  return useTLocation();
}

export function useNavigate() {
  const navigate = useTNavigate();
  return (to: string | number, opts?: { state?: unknown; replace?: boolean }) => {
    if (typeof to === "number") return window.history.go(to);
    return navigate({ to: to as never, ...(opts?.state !== undefined ? { state: opts.state as never } : {}), ...(opts?.replace ? { replace: true } : {}) });
  };
}
