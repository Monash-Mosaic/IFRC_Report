import React from 'react';
import { getComponentDefinition } from './componentRegistry.js';
import { XmlChapterError } from './errors.js';

// Keep this list deliberately closed.  XML names must never be used as React
// element names, and no XML attributes are copied to intrinsic elements.
const INTRINSIC = new Map([
  ['paragraph', 'p'],
  ['heading', null],
  ['strong', 'strong'],
  ['emphasis', 'em'],
  ['quote', 'blockquote'],
  ['link', 'a'],
  ['figcaption', 'figcaption'],
]);

/** Renders a normalized chapter tree. */
export function renderChapter(chapterTree) {
  return renderChildren(chapterTree?.children);
}

/** Recursively turns plain ChapterTree nodes into React elements. */
export function renderChildren(children = []) {
  return (Array.isArray(children) ? children : []).map((child, index) =>
    renderNode(child, `${child?.type || 'node'}-${index}`)
  );
}

/** Renders a single normalized node. */
function renderNode(node, key) {
  if (!node) return null;
  if (node.type === 'text') return node.value;

  if (node.type === 'component') {
    const definition = getComponentDefinition(node.name);
    if (!definition) return null;
    if (typeof definition.component !== 'function') {
      throw new XmlChapterError(
        `Component "${node.name}" is not registered with a renderable React component`,
        { node }
      );
    }
    // Props were parsed and validated by the component registry.  Construct a
    // fresh object so a tree cannot mutate registry data or add event props.
    const props = { ...(node.props || {}), key };
    // ChapterImage takes its source caption as a prop, not as children.
    if (node.caption) props.caption = renderChildren(node.caption);
    let children;
    try {
      children = renderChildren(node.children);
    } catch (error) {
      if (error instanceof XmlChapterError) throw error;
      throw new XmlChapterError(
        `Failed to render component "${node.name}": ${error.message}`,
        { node }
      );
    }
    return React.createElement(definition.component, props, ...children);
  }

  if (node.type === 'heading') {
    const depth = Number.isInteger(node.depth) && node.depth >= 1 && node.depth <= 4
      ? node.depth : 1;
    return React.createElement(`h${depth}`, {
      id: node.id,
      className: headingClassName(depth),
      key,
    },
      ...renderChildren(node.children));
  }

  if (node.type === 'list') {
    const tag = node.ordered ? 'ol' : 'ul';
    return React.createElement(tag, {
      key,
      className: node.ordered
        ? 'list-decimal ps-12 [&>li::marker]:text-[#ee2435] [&>li::marker]:font-bold'
        : "list-['—'] ps-12 marker:font-bold [&>li]:ps-5 marker:text-[#ee2435] text-balance",
    }, renderChildren(node.children));
  }
  if (node.type === 'listItem') {
    return React.createElement('li', { key, className: 'mb-3' },
      renderChildren(node.children));
  }

  const intrinsic = INTRINSIC.get(node.type);
  if (intrinsic) {
    const props = { key };
    if (node.type === 'link' && safeLink(node.props?.href)) {
      props.href = node.props.href;
    }
    return React.createElement(intrinsic, props, renderChildren(node.children));
  }

  if (node.type === 'endnoteReference') {
    return Number.isInteger(node.n)
      ? React.createElement('sup', { key },
        React.createElement('a', { id: `endnote-ref-${node.n}`, href: `#endnote-${node.n}` }, String(node.n)))
      : null;
  }

  if (node.type === 'endnotes') {
    return React.createElement('ol', {
      key,
      className: 'list-decimal ps-12 [&>li::marker]:text-[#ee2435] [&>li::marker]:font-bold',
    }, ...(node.children || []).map((item, i) => React.createElement('li', {
      key: `endnote-${i}`,
      id: `endnote-${item.n}`,
      value: item.n,
      className: 'mb-3',
    }, ...renderChildren(item.children), ' ',
    React.createElement('a', {
      href: `#endnote-ref-${item.n}`,
      'aria-label': `Back to reference ${item.n}`,
    }, '↩'))));
  }

  if (node.type === 'table' || node.type === 'tableCell' || node.type === 'tableHeaderCell') {
    const tag = node.type === 'table' ? 'table' : node.type === 'tableHeaderCell' ? 'th' : 'td';
    return React.createElement(tag, { key }, renderChildren(node.children));
  }
  return null;
}

/** Returns the typography classes for a normalized heading depth. */
function headingClassName(depth) {
  const sizeByDepth = {
    1: 'text-4xl',
    2: 'text-3xl',
    3: 'text-2xl',
    4: 'text-xl',
  };
  return `font-bold ${sizeByDepth[depth] || sizeByDepth[1]} text-balance`;
}

/** Returns a safe same-document or HTTPS link value. */
function safeLink(value) {
  return typeof value === 'string' &&
    (/^#[A-Za-z][\w-]*$/.test(value) || /^https:\/\//i.test(value));
}

export default renderChapter;
