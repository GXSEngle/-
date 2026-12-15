import type { TocItem } from '@/content/book';

export function TocList({ items }: { items: TocItem[] }) {
  return (
    <ol className="toc-list">
      {items.map((item) => (
        <li key={item.number} className="toc-item">
          <div className="toc-row">
            <span className="toc-no">{item.number}</span>
            <span className="toc-title">{item.title}</span>
          </div>
          {item.children && item.children.length > 0 ? (
            <ul className="toc-children">
              {item.children.map((child) => (
                <li key={child.number} className="toc-child">
                  <span className="toc-child-no">{child.number}</span>
                  <span>{child.title}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
