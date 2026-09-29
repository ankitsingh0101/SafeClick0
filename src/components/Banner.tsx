import { PhoneCall, ExternalLink } from 'lucide-react';

export default function Banner() {
  return (
    <div className="bg-red-600 text-white px-4 py-2.5" role="banner">
      <div className="mx-auto flex items-center justify-center gap-2 text-center text-sm font-medium">
        <PhoneCall className="h-4 w-4 shrink-0" />
        <span>
          Been scammed? Call <strong className="font-bold">1930</strong> (National Cyber Crime Helpline) or report at{' '}
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline inline-flex items-center gap-0.5 hover:text-red-100"
          >
            cybercrime.gov.in <ExternalLink className="h-3 w-3" />
          </a>
        </span>
      </div>
    </div>
  );
}
