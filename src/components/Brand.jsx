import { Link } from 'react-router-dom';

export default function Brand({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex shrink-0 items-center"
      aria-label="Manhosh home"
    >
      <img
        src="/images/manhosh-logo-navbar.webp"
        alt="MANHOSH"
        width="150"
        height="78"
        draggable="false"
        className="h-[52px] w-[130px] object-contain transition-opacity duration-300 group-hover:opacity-80 sm:h-[64px] sm:w-[160px]"
      />
    </Link>
  );
}
