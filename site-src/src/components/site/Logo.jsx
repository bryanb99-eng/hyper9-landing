import logo from "@/assets/hyper9-logo.png";
import { Link } from "@/lib/Link";
import { Image } from "@/components/ui/image";

export default function Logo({ className = "" }) {
  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Hyper9 Media home">
      <Image src={logo} loading="eager" alt="Hyper9 Media" fittingType="fit" className="block !h-14 !w-auto shrink-0 !object-contain lg:!h-24 group-[.footer-brand]:!h-28 lg:group-[.footer-brand]:!h-36" />
    </Link>
  );
}