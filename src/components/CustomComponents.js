import React, { Children } from 'react';
import { ArrowRight, BookA, Info, Quote } from 'lucide-react';
import {
  Deprivational,
  Digital,
  Informational,
  Longitudinal,
  Physical,
  Psychological,
  Social,
  Societal,
} from '@/components/icons/toh';
import { getLocale, getTranslations } from 'next-intl/server';
import Tooltip from './Tooltip';
import Image from 'next/image';

// Lightweight placeholder components used by MDX content.
// These are intentionally minimal so pages render without styling dependencies.
// TODO: Enhance these components with styling as needed.
// <div className="[border-inline-start:1px_solid_#ee2435]" />

export function ContributorTag({ children, ...props }) {
  const numberOfContributors = React.Children.count(children);
  return (
    <div className={`grid grid-cols-1 md:grid-cols-${numberOfContributors} gap-4`}>{children}</div>
  );
}

export function Contributor({ children, ...props }) {
  // this component only accept ContributorName, ContributorRole, and ContributorEntity as children
  const childrenArray = React.Children.toArray(children);
  const name = childrenArray.find((child) => child.type === ContributorName);
  const role = childrenArray.find((child) => child.type === ContributorRole);
  const entity = childrenArray.find((child) => child.type === ContributorEntity);
  return (
    <div {...props}>
      <div>{name}</div>
      <div>{entity}</div>
      <div>{role}</div>
    </div>
  );
}

export function ContributorEntity({ children, ...props }) {
  return (
    <div className="inline-block text-sm font-extralight border-b-1 border-[#ee2435]" {...props}>
      {children}
    </div>
  );
}

export function ContributorName({ children, ...props }) {
  return (
    <div {...props} className="inline-block text-sm font-medium border-b-2 border-[#ee2435]">
      {children}
    </div>
  );
}

export function Contributors({ children, ...props }) {
  return (
    <div
      role="group"
      aria-label="Contributors"
      style={{
        borderBottom: '2px solid #ee2435',
        paddingBottom: '4px',
        fontWeight: '600',
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function ContributorRole({ children, ...props }) {
  return (
    <div className="text-sm font-bold" {...props}>
      {children}
    </div>
  );
}
export function Spotlight({ children, ...props }) {
  return (
    // <div className="grid grid-cols-[5%_95%] w-full h-auto border-l border-l-[#ee2435]">
    <div className="grid grid-cols-[5%_95%] w-full h-auto [border-inline-start:1px_solid_#ee2435]">
      <div className="bg-[#ee2435] translate-y-5 w-full [margin-inline-start:-1px]"></div>
      <div
        className="self-start bg-[#b3ffff] font-bold text-4xl p-6 [margin-inline-start:-1px]"
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export function SideNote({ children, ...props }) {
  return (
    <aside
      style={{
        padding: '0.75rem',
        borderLeft: '4px solid #ee2435',
        background: '#f8fafc',
      }}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SmallQuote({ children, variant = 'default', ...props }) {
  const isFrench = variant === 'fr';

  return (
    <blockquote
      className="font-[var(--font-bespoke-serif)] my-4 text-2xl font-extrabold max-w-full overflow-hidden"
      {...props}
    >
      <div className="flex items-start gap-3 sm:gap-8 min-w-0 max-w-full">
        {isFrench ? (
          <span className="shrink-0 text-[#ee2435] text-6xl sm:text-[5.5rem] font-black leading-[0.75] relative -top-3 sm:-top-5 tracking-[-0.16em]">«</span>
        ) : (
          <Quote
            className="w-8 h-8 shrink-0 rotate-180 text-[#ee2435]"
            strokeWidth={2}
            fill="#ee2435"
          />
        )}

        <span className="min-w-0 max-w-full break-words">{children}</span>
      </div>
    </blockquote>
  );
}

export function SmallQuoteAuthor({ children, ...props }) {
  return (
    <div
      className="ms-12 text-start font-extralight border-t-2 border-[#ee2435]"
      {...props}
    >
      {children}
    </div>
  );
}

export function PullQuote({ children, ...props }) {
  return (
    <blockquote className="my-8" {...props}>
      <div className="flex items-start gap-6">
        <Quote
          className="w-5 h-5 shrink-0 text-[#8549e7] rotate-180"
          strokeWidth={2}
          fill="#8549e7"
        />
        <p className="font-[var(--font-bespoke-serif)] text-2xl italic leading-relaxed">
          {children}
        </p>
      </div>
      <div className="flex items-end mt-4 [padding-inline-start:4.5rem]">
        <div className="flex-1 h-[3px] bg-[#8549e7]" />
        <div className="w-10 h-3 bg-[#8549e7] shrink-0" />
      </div>
    </blockquote>
  );
}

export function ContributorSpotlight({ children, ...props }) {
  return (
    <section
      style={{
        padding: '1rem',
        border: '1px dashed #d1d5db',
        borderRadius: 8,
        background: '#ffffff',
      }}
      {...props}
    >
      {children}
    </section>
  );
}

export function ContributorSpotlightName({ children, ...props }) {
  return (
    <div style={{ fontWeight: 700 }} {...props}>
      {children}
    </div>
  );
}

export function ContributorSpotlightPosition({ children, ...props }) {
  return (
    <div style={{ color: '#6b7280' }} {...props}>
      {children}
    </div>
  );
}

export function ContributorSpotlightRole({ children, ...props }) {
  return (
    <div style={{ fontStyle: 'italic' }} {...props}>
      {children}
    </div>
  );
}

export function ChapterQuote({ children, ...props }) {
  return (
    <div style={{ color: '#6b7280', fontSize: '2rem', lineHeight: 1.2 }} {...props}>
      {children}
    </div>
  );
}

export function AsksAims({ children, ...props }) {
  return (
    <section
      className="relative block lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start my-8"
      {...props}
    >
      {/* vertical divider (desktop only) */}
      <div className="hidden lg:block absolute left-1/2 top-0 h-full w-px bg-black -translate-x-1/2" />

      {children}
    </section>
  );
}

export async function Asks({ children, ...props }) {
  const t = await getTranslations('AsksAims');
  return (
    <div {...props}>
      {/* Title NOT bold */}
      <div className="text-[#ee2435] text-2xl font-normal border-b-2 border-black pb-1 mb-4 lg:border-b-0">
        {t('asks')}
      </div>

      {/* Content IS bold */}
      <div className="font-bold leading-relaxed [&>p]:mb-4 [&>p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}

export async function Aims({ children, ...props }) {
  const t = await getTranslations('AsksAims');
  return (
    <div className="mt-8 lg:mt-0" {...props}>
      {/* Title NOT bold */}
      <div className="text-[#ee2435] text-2xl font-normal border-b-2 border-black pb-1 mb-4 lg:border-b-0">
        {t('aims')}
      </div>

      {/* Content IS bold */}
      <div className="font-bold leading-relaxed [&>p]:mb-4 [&>p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}

export function ReccomendationsTitle({ children, ...props }) {
  return (
    <div
      aria-label="ReccomendationsTitle"
      style={{
        color: '#ee2435',
        fontSize: '1.5rem',
        borderBottom: '2px solid #030303ff',
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function Reccomendations({ children, ...props }) {
  return (
    <div aria-label="Reccomendations" style={{ fontWeight: 700 }} {...props}>
      {children}
    </div>
  );
}

export function H1Contributor({ children, ...props }) {
  return (
    <div
      aria-label="H1Contributors"
      style={{
        borderBottom: '3px solid #ee2435',
        paddingBottom: '2px',
        fontWeight: '400',
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function Anchor({ children, meta, ...props }) {
  return (
    <div className="grid grid-cols-[5%_95%] w-full h-auto pt-4 pb-4 items-center">
      <div className="text-sm text-[#fe4d60] text-end">{meta}</div>
      <div className="[padding-inline-start:1.5rem] font-bold text-2xl" {...props}>
        {children}
      </div>
    </div>
  );
}

export function ColumParagraphs({ children, count = 2, ...props }) {
  return (
    <div className={`grid gap-6 md:grid-cols-${count}`} {...props}>
      {children}
    </div>
  );
}

export function ColumParagraph({ children, ...props }) {
  return (
    <div className="space-y-4" {...props}>
      {children}
    </div>
  );
}

export function FeatureImage({ src, description, ...props }) {
  return (
    <figure>
      <Image className="w-full mb-4" alt={src} src={src} {...props} />
      {description && (
        <figcaption className="text-xs font-medium">
          {description} <span className="text-red-500">@IFRC</span>
        </figcaption>
      )}
    </figure>
  );
}

export function Definition({ children, ...props }) {
  return (
    <div
      className="font-[var(--font-bespoke-serif)] font-extrabold border-b-2 border-[#030303ff] text-2xl inline-flex items-center gap-2"
      {...props}
    >
      <BookA className="w-6 h-6" />
      {children}
    </div>
  );
}

export function DefinitionDescription({ children, ...props }) {
  return (
    <aside
      className="font-[var(--font-bespoke-serif)] font-normal [padding-inline:0.75rem] [padding-block:0.75rem] [border-inline-start:4px_solid_#030303ff] bg-slate-50 text-xl"
      {...props}
    >
      {children}
    </aside>
  );
}

export function FundamentalPrinciples({ children, ...props }) {
  return (
    <div
      className="font-[var(--font-bespoke-serif)] font-extrabold border-b-2 border-[#fe4d60] text-[#fe4d60] text-2xl inline-flex items-center gap-2"
      {...props}
    >
      <BookA className="w-6 h-6" />
      {children}
    </div>
  );
}

export function FundamentalPrinciplesDescriptionBox({ children, ...props }) {
  return (
    <aside
      className="font-[var(--font-bespoke-serif)] font-normal [padding-inline:0.75rem] [padding-block:0.75rem] [border-inline-start:4px_solid_#030303ff] bg-slate-50 text-xl flex flex-col gap-4"
      {...props}
    >
      {children}
    </aside>
  );
}

export function FundamentalPrinciplesDescriptionBoxBody({ children, ...props }) {
  return <div {...props}>{children}</div>;
}

export async function TohInsight({
  children,
  types = [],
  align = 'left',
  underline = false,
  ...props
}) {
  const toh = await getTranslations('TohIcons');

  const svgMap = {
    Physical: (
      <Tooltip key={'PHY_tip'} tooltipText={toh('physical')} orientation="top">
        <Physical key={'PHY'} className="w-5 h-5" />
      </Tooltip>
    ),
    Psychological: (
      <Tooltip key={'PSY_tip'} tooltipText={toh('psychological')} orientation="top">
        <Psychological key={'PSY'} className="w-5 h-5" />
      </Tooltip>
    ),
    Social: (
      <Tooltip key={'SCL_tip'} tooltipText={toh('social')} orientation="top">
        <Social key={'SCL'} className="w-5 h-5" />
      </Tooltip>
    ),
    Societal: (
      <Tooltip key={'SCT_tip'} tooltipText={toh('societal')} orientation="top">
        <Societal key={'SCT'} className="w-5 h-5" />
      </Tooltip>
    ),
    Informational: (
      <Tooltip key={'INF_tip'} tooltipText={toh('informational')} orientation="top">
        <Informational key={'INF'} className="w-5 h-5" />
      </Tooltip>
    ),
    Digital: (
      <Tooltip key={'DIG_tip'} tooltipText={toh('digital')} orientation="top">
        <Digital key={'DIG'} className="w-5 h-5" />
      </Tooltip>
    ),
    Deprivational: (
      <Tooltip key={'DEP_tip'} tooltipText={toh('deprivational')} orientation="top">
        <Deprivational key={'DEP'} className="w-5 h-5" />
      </Tooltip>
    ),
    Longitudinal: (
      <Tooltip key={'LON_tip'} tooltipText={toh('longitudinal')} orientation="top">
        <Longitudinal key={'LON'} className="w-5 h-5" />
      </Tooltip>
    ),
  };

  const iconRowStyle = align === 'right' ? { marginInlineStart: 'auto' } : undefined;
  const containerStyle = underline
    ? { width: '100%', borderBottom: '1px solid #ee2435', paddingBottom: '0.5rem' }
    : { width: '100%' };

  return (
    <div style={containerStyle} {...props}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          width: 'fit-content',
          ...iconRowStyle,
        }}
      >
        {types.map((code) => {
          return svgMap[code];
        })}
      </div>
    </div>
  );
}

function chunkByPredicate(array, predicate) {
  const chunkedArray = [];
  if (!array || array.length === 0) {
    return chunkedArray;
  }

  let currentChunk = [array[0]];
  chunkedArray.push(currentChunk);

  for (let i = 1; i < array.length; i++) {
    const currentElement = array[i];
    const previousElement = array[i - 1];

    // If the predicate condition changes between the current and previous element
    if (predicate(currentElement) !== predicate(previousElement)) {
      currentChunk = [currentElement];
      chunkedArray.push(currentChunk);
    } else {
      // Otherwise, add to the current chunk
      currentChunk.push(currentElement);
    }
  }

  return chunkedArray;
}

export const Box = async ({ children, index, types, arrowHref, arrowLabel, ...props }) => {
  const c = await getTranslations('ContributionInsight');
  const [h2, ...rest] = Children.toArray(children);
  const contributorTagIndex = rest.findIndex((child) => child.type === ContributorTag);
  const contributorTag = contributorTagIndex >= 0 ? rest.splice(contributorTagIndex, 1) : [];
  const splittedByAnchor = chunkByPredicate(rest, (child) => child.type === Anchor);
  const spotlightHeading = React.isValidElement(h2)
    ? React.cloneElement(h2, { id: null })
    : h2;
  return (
    <div id={h2?.props?.id}>
      <div className="text-[#ee2435] grid grid-cols-[5%_95%] w-full h-auto" {...props}>
        <div className="[border-inline-start:1px_solid_#ee2435]" />
        <div className="flex items-center justify-between pt-4 pb-4">
          <span>
            {c('title')} {index}
          </span>
          <div className="flex items-center gap-3">
            {types ? <TohInsight types={types} /> : null}
            {arrowHref ? (
              <a
                href={arrowHref}
                aria-label={arrowLabel ?? 'Jump to referenced content'}
                className="text-[#8b5cf6] hover:text-[#7c3aed] transition-colors"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={2.75} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
      {h2 ? <Spotlight>{spotlightHeading}</Spotlight> : null}
      {splittedByAnchor.map((chunk, index) => {
        if (chunk[0].type === Anchor) {
          return chunk[0];
        }
        return (
          <div key={index} className="grid grid-cols-[5%_95%] w-full h-auto">
            <div className="[border-inline-end:1px_solid_#ee2435]" />
            <div className="grid grid-cols-1 gap-8 pt-[20px] pb-[calc(var(--spacing)*8)] [padding-inline-start:1.5rem] font-light">
              {chunk}
            </div>
          </div>
        );
      })}
      <div className="grid grid-cols-[5%_95%] w-full h-auto">
        <div className="[border-inline-end:1px_solid_#ee2435]" />
        <div
          className="grid grid-cols-1 gap-8 [padding-inline-start:1.5rem] [border-inline-start:4px_solid_#ee2435] [&_div]:[margin-inline-start:-2px]"
          {...props}
        >
          {contributorTag}
        </div>
      </div>
    </div>
  );
};

export function QuestionAnswerBox({ children, ...props }) {
  return (
    <section className="my-8 grid grid-cols-[auto_1fr]" {...props}>
      {children}
    </section>
  );
}

export function QuestionAnswerBoxTitle({ children, ...props }) {
  return (
    <>
      <div
        className="flex items-start pt-1 pb-3 [border-inline-end:2px_solid_#fe4d60] [padding-inline-end:0.75rem] border-b-2 border-b-[#fe4d60]"
        {...props}
      >
        <Info className="w-7 h-7 shrink-0" strokeWidth={1.5} />
      </div>
      <span className="font-bold text-2xl [padding-inline-start:0.75rem] pb-3 border-b-2 border-b-[#fe4d60]">
        {children}
      </span>
    </>
  );
}

export function QuestionAnswerBoxBody({ children, ...props }) {
  return (
    <>
      <div className="[border-inline-end:2px_solid_#fe4d60] [padding-inline-end:0.75rem]" />
      <div className="[padding-inline-start:0.75rem] space-y-4 mt-4" {...props}>
        {children}
      </div>
    </>
  );
}

export function ChapterImage({
  imagePath,
  alt = 'Alt',
  width = 900,
  height = 700,
  imageTitle,
  imageSubtitle,
  caption,
  imageIndex,
  imageLabel = 'Fig',
}) {
  return (
    <figure className="w-full">
      {imageTitle || imageSubtitle || imageIndex ? (
        <div className="mb-3 text-left max-w-[900px] mx-auto">
          {imageTitle || imageIndex ? (
            <div className="flex items-start">
              {imageIndex ? (
                <FigureLabel index={imageIndex} label={imageLabel} className="me-2" />
              ) : null}
              <div>
                {imageTitle ? <span className="text-2xl font-bold">{imageTitle}</span> : null}
                {imageSubtitle ? (
                  <p className="mt-1 text-base font-light text-slate-700">{imageSubtitle}</p>
                ) : null}
              </div>
            </div>
          ) : null}
          {!imageTitle && imageSubtitle ? (
            <p className="mt-1 text-base font-light text-slate-700">{imageSubtitle}</p>
          ) : null}
        </div>
      ) : null}
      <div
        className="overflow-hidden select-none w-full rounded-lg"
        style={{
          maxWidth: width,
          margin: '0 auto',
        }}
      >
        <Image src={imagePath} alt={alt} width={width} height={height} className="w-full h-auto" />
      </div>
      {caption ? (
        <figcaption className="mt-2 max-w-[900px] mx-auto text-right text-sm text-slate-600">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function EndnotesLink({ children, ...props }) {
  const linkClass = 'underline decoration-blue-600 wrap-break-word break-all text-black';
  const childArray = React.Children.toArray(children);
  const anchorChild = childArray.find(
    (child) => React.isValidElement(child) && child.type === 'a'
  );
  const trailingText = childArray
    .filter((child) => typeof child === 'string')
    .join('')
    .trim();

  if (anchorChild && trailingText) {
    throw new Error(
      'EndnotesLink children must be a single URL string or a single anchor element.'
    );
  }

  const rawHref = anchorChild
    ? anchorChild.props.href
    : typeof children === 'string'
      ? children
      : trailingText;

  const href = (() => {
    const trimmed = String(rawHref ?? '').trim();
    if (!trimmed) return trimmed;
    if (trimmed.startsWith('#') || trimmed.startsWith('/') || trimmed.startsWith('//')) return trimmed;
    if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  })();

  const content = anchorChild ? anchorChild.props.children : children;
  const mergedClassName = anchorChild
    ? [anchorChild.props.className, linkClass].filter(Boolean).join(' ')
    : linkClass;

  return (
    <a
      href={href}
      className={mergedClassName}
      {...props}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  );
}

export function ChapterLink({ children, ...props }) {
  return (
    <a className="text-[#ee2435]" {...props}>
      {children}
    </a>
  );
}

export function InterChapterLink({ href, children, className = '', ...props }) {
  return (
    <a href={href} {...props}>
      <span className={['text-purple-600', className].filter(Boolean).join(' ')}>{children}</span>
    </a>
  );
}

export function HeadingLabel({ index, className = '', ...props }) {
  return (
    <span
      className={`inline-block align-top me-3 text-[#fe4d60] text-2xl font-medium ${className}`}
      {...props}
    >
      {index}
    </span>
  );
}

export function TableLabel({ index, label = 'Table', className = '', ...props }) {
  return (
    <span
      className={`inline-block align-top me-3 text-[#fe4d60] text-base font-medium ${className}`}
      {...props}
    >
      {label} {index}
    </span>
  );
}

export function FigureLabel({ index, label = 'Fig', className = '', ...props }) {
  return (
    <span
      className={`inline-block align-top me-3 text-[#fe4d60] text-sm font-medium ${className}`}
      {...props}
    >
      {label} {index}
    </span>
  );
}

export function Table({children, className = '', ...props}) {
  return (
    <table className={`w-full border-separate border-spacing-x-2 border-spacing-y-0 text-start ${className}`} {...props}>
      {children}
    </table>
  );
}

export function TableCaption({ children, className = '', ...props }) {
  return (
    <caption className={`target:scroll-mt-[100px] caption-top [padding-inline-start:1rem] text-4xl font-bold text-start mb-4 ${className}`} {...props}>
      {children}
    </caption>
  )
}

export function TableColGroup({ columns = [] }) {
  return (
    <colgroup>
      {columns.map((column, index) => (
        <col key={index} className={column} />
      ))}
    </colgroup>
  );
}

export function TableHead({ children, className = '', ...props }) {
  return (
    <thead className={`${className}`} {...props}>
      {children}
    </thead>
  );
}

export function TableRow({ children, className = '', ...props }) {
  return (
    <tr className={`${className}`} {...props}>
      {children}
    </tr>
  )
}

export function TableHeaderCell({ children, className = '', ...props }) {
  return (
    <th className={`border-t-[2px] border-[#3a3a3a] py-6 font-bold text-start align-top ${className}`} {...props}>
      {children}
    </th>
  );
}

export function TableBody({ children, className = '', ...props }) {
  return (
    <tbody className={`${className}`} {...props}>
      {children}
    </tbody>
  );
}

export function TableCell({ children, className = '', ...props }) {
  return (
    <td className={`border-t-[1px] pt-2 pb-4 pe-2 text-start align-top ${className}`} {...props}>
      {children}
    </td>
  )
}

const TOH_ICON_BY_TYPE = {
  Physical,
  Psychological,
  Social,
  Societal,
  Informational,
  Deprivational,
  Digital,
  Longitudinal,
};

/** Renders a typology-of-harm icon by canonical type name. */
export function TohIcon({ type, className = 'w-8 h-8', ...props }) {
  const Icon = TOH_ICON_BY_TYPE[type];
  if (!Icon) return null;
  return <Icon className={className} {...props} />;
}

const CustomComponents = {
  Box,
  H1Contributor,
  Contributors,
  ContributorRole,
  Spotlight,
  SideNote,
  ChapterQuote,
  Anchor,
  ColumParagraphs,
  ColumParagraph,
  FeatureImage,
  SmallQuote,
  SmallQuoteAuthor,
  PullQuote,
  ContributorSpotlight,
  ContributorSpotlightName,
  ContributorSpotlightPosition,
  ContributorSpotlightRole,
  ChapterImage,
  QuestionAnswerBox,
  QuestionAnswerBoxTitle,
  QuestionAnswerBoxBody,
  Definition,
  DefinitionDescription,
  H1Contributor,
  Asks,
  Aims,
  AsksAims,
  Reccomendations,
  ReccomendationsTitle,
  EndnotesLink,
  ChapterLink,
  InterChapterLink,
  HeadingLabel,
  TableLabel,
  FigureLabel,
  FundamentalPrinciples,
  FundamentalPrinciplesDescriptionBox,
  FundamentalPrinciplesDescriptionBoxBody,
  Table,
  TableCaption,
  TableColGroup,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  TohIcon,
};

export default CustomComponents;
