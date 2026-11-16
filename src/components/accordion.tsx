import { Plus } from 'lucide-react';
export function Accordion({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="accordion">
      {items.map((item) => (
        <details key={item.title}>
          <summary>
            {item.title}
            <Plus size={18} />
          </summary>
          <p>{item.text}</p>
        </details>
      ))}
    </div>
  );
}
