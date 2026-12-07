import { createElement, Fragment, useMemo, type ReactNode } from 'react';
import { FormulaRenderer } from '../../shared/components/FormulaRenderer';
import { sanitizeSvgMarkup, splitInlineLatex } from './quiz-engine.utils';

interface QuizRichTextProps {
  text: string;
  className?: string;
}

export function QuizRichText({ text, className = '' }: QuizRichTextProps) {
  const segments = useMemo(() => splitInlineLatex(text), [text]);

  return (
    <span className={className}>
      {segments.map((segment, index) => {
        if (segment.type === 'inline-latex') {
          return (
            <FormulaRenderer
              key={index}
              latex={segment.value}
              displayMode={false}
              className="mx-0.5"
            />
          );
        }
        if (segment.type === 'block-latex') {
          return (
            <FormulaRenderer
              key={index}
              latex={segment.value}
              displayMode
              className="my-2"
            />
          );
        }
        return <Fragment key={index}>{segment.value}</Fragment>;
      })}
    </span>
  );
}

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'defs',
  'marker',
  'lineargradient',
  'radialgradient',
  'stop',
  'title',
  'desc',
]);

const SVG_ATTR_REACT_MAP: Record<string, string> = {
  viewbox: 'viewBox',
  preserveaspectratio: 'preserveAspectRatio',
  'stroke-width': 'strokeWidth',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-opacity': 'strokeOpacity',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'text-anchor': 'textAnchor',
  'dominant-baseline': 'dominantBaseline',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'font-family': 'fontFamily',
  'marker-end': 'markerEnd',
  'marker-start': 'markerStart',
  'marker-mid': 'markerMid',
  markerwidth: 'markerWidth',
  markerheight: 'markerHeight',
  refx: 'refX',
  refy: 'refY',
  gradientunits: 'gradientUnits',
  stopcolor: 'stopColor',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  class: 'className',
};

function renderSafeSvgElement(node: Node, key: number): ReactNode {
  if (node.nodeType === 3) {
    return node.textContent;
  }
  if (node.nodeType !== 1) {
    return null;
  }
  const el = node as Element;
  const tagLower = el.tagName.toLowerCase();
  if (!ALLOWED_SVG_TAGS.has(tagLower)) {
    return null;
  }

  const reactTag =
    tagLower === 'lineargradient'
      ? 'linearGradient'
      : tagLower === 'radialgradient'
        ? 'radialGradient'
        : tagLower;

  const props: Record<string, string | number> = { key };
  for (let i = 0; i < el.attributes.length; i += 1) {
    const attr = el.attributes[i];
    const nameLower = attr.name.toLowerCase();
    if (nameLower.startsWith('on')) {
      continue;
    }
    if (
      (nameLower === 'href' || nameLower === 'xlink:href') &&
      /^\s*(javascript|data):/i.test(attr.value)
    ) {
      continue;
    }
    const reactAttr = SVG_ATTR_REACT_MAP[nameLower] ?? attr.name;
    if (reactAttr === 'style') {
      continue;
    }
    props[reactAttr] = attr.value;
  }

  if (tagLower === 'svg') {
    props.className = `mx-auto h-auto w-full max-w-md ${props.className ?? ''}`.trim();
    if (!props.role) {
      props.role = 'img';
    }
  }

  const children: ReactNode[] = [];
  for (let i = 0; i < el.childNodes.length; i += 1) {
    const child = renderSafeSvgElement(el.childNodes[i], i);
    if (child !== null) {
      children.push(child);
    }
  }

  return createElement(reactTag, props, ...children);
}

interface QuizSvgVisualProps {
  svgMarkup: string;
  caption?: string;
}

export function QuizSvgVisual({ svgMarkup, caption }: QuizSvgVisualProps) {
  const renderedSvg = useMemo(() => {
    if (typeof DOMParser === 'undefined') {
      return null;
    }
    const sanitized = sanitizeSvgMarkup(svgMarkup);
    if (!sanitized) {
      return null;
    }
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitized, 'image/svg+xml');
    const parseError = doc.querySelector('parsererror');
    const root = doc.documentElement;
    if (parseError || !root || root.tagName.toLowerCase() !== 'svg') {
      return null;
    }
    return renderSafeSvgElement(root, 0);
  }, [svgMarkup]);

  if (!renderedSvg) {
    return null;
  }

  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-100">
      <div className="flex justify-center overflow-x-auto text-slate-900">{renderedSvg}</div>
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-slate-500">{caption}</figcaption>
      )}
    </figure>
  );
}
