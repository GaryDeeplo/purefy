import { Link } from "wouter";
import { useTranslation } from "@/lib/i18n";

interface LocaleLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  "data-testid"?: string;
}

export function LocaleLink({ href, children, className, onClick, "data-testid": testId }: LocaleLinkProps) {
  const { localePath } = useTranslation();
  
  return (
    <Link href={localePath(href)} className={className} onClick={onClick} data-testid={testId}>
      {children}
    </Link>
  );
}

export default LocaleLink;
