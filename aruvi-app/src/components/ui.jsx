import Icon from './Icon.jsx';

export function Container({ className = '', children, ...props }) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-[clamp(20px,4vw,40px)] ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Eyebrow({ className = '', children }) {
  return (
    <p className={`mb-[18px] flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-gold ${className}`}>
      {children}
    </p>
  );
}

// Section heading. `aside` puts a short paragraph to the right on wide screens.
export function SectionHead({ id, eyebrow, title, intro, aside, center = false, dark = false, className = '' }) {
  const h2 = `text-[clamp(38px,5vw,60px)] ${dark ? 'text-paper' : ''}`;
  if (aside) {
    return (
      <header className={`mb-[clamp(40px,5vw,60px)] flex flex-wrap items-end justify-between gap-x-14 gap-y-5 ${className}`}>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id} className={h2}>{title}</h2>
        </div>
        <p className="max-w-[44ch] text-[17px]">{aside}</p>
      </header>
    );
  }
  return (
    <header className={`mb-[clamp(40px,5vw,60px)] max-w-[640px] ${center ? 'mx-auto text-center' : ''} ${className}`}>
      <Eyebrow className={`${center ? 'justify-center' : ''} ${dark ? 'text-gold-soft' : ''}`}>{eyebrow}</Eyebrow>
      <h2 id={id} className={h2}>{title}</h2>
      {intro && <p className={`mt-[18px] max-w-[52ch] text-lg ${center ? 'mx-auto' : ''} ${dark ? 'text-paper/70' : ''}`}>{intro}</p>}
    </header>
  );
}

const BUTTON = {
  base: 'inline-flex items-center justify-center gap-2.5 rounded-full border font-semibold leading-none tracking-[.01em] no-underline transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px cursor-pointer',
  size: {
    sm: 'min-h-[42px] px-[18px] text-sm',
    md: 'min-h-12 px-6 text-[15px]',
    lg: 'min-h-14 px-[30px] text-base',
  },
  // Each variant sets exactly one border colour, so classes never compete
  variant: {
    primary: 'border-transparent bg-wine text-paper hover:bg-wine-hover',
    outline: 'border-line-strong bg-transparent text-ink hover:border-wine hover:text-wine',
    gold: 'border-transparent bg-gold-pale text-wine-ink hover:bg-[#F7EDDB]',
  },
};

export function buttonClass({ variant = 'primary', size = 'md', block = false, className = '' } = {}) {
  return `${BUTTON.base} ${BUTTON.size[size]} ${BUTTON.variant[variant]} ${block ? 'w-full' : ''} ${className}`;
}

// Text link with an arrow that nudges on hover
export function ArrowLink({ href, className = '', children, ...props }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-2 py-1.5 text-[15px] font-semibold underline decoration-1 underline-offset-[7px] ${className}`} {...props}>
      {children}
      <Icon name="arrowRight" className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-[3px]" />
    </a>
  );
}

// Small honest label on pictures that aren't photos of the shop's actual packs
const NOTE_LABEL = { representative: 'Representative', illustration: 'Illustration' };
export function ImgNote({ kind, label, className = '' }) {
  const text = label || NOTE_LABEL[kind];
  if (!text) return null;
  return (
    <span className={`pointer-events-none absolute rounded-full bg-card/80 px-[9px] py-1 text-[10.5px] font-medium tracking-[.06em] text-body backdrop-blur-sm ${className || 'right-3.5 bottom-3'}`}>
      {text}
    </span>
  );
}
