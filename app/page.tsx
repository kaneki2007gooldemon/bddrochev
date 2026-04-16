import { getItems } from '@/db/queries';
import { createItem, removeItem } from './actions';

export default async function Page() {
  const data = await getItems();

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Список</h1>

      <form action={createItem} className="border p-4 rounded mb-6 space-y-3">
        <input name="name" placeholder="Название *" required className="border p-2 w-full rounded" />
        <textarea name="note" placeholder="Заметка" rows={2} className="border p-2 w-full rounded" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Добавить</button>
      </form>

      <div className="space-y-3">
        {data.map(item => (
          <div key={item.id} className="border p-3 rounded flex justify-between">
            <div>
              <div className="font-semibold">{item.name}</div>
              {item.note && <div className="text-sm text-gray-600">{item.note}</div>}
              <div className="text-xs text-gray-400">{item.created?.toLocaleString()}</div>
            </div>
            <form action={removeItem}>
              <input type="hidden" name="id" value={item.id} />
              <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">Удалить</button>
            </form>
          </div>
        ))}
        {data.length === 0 && <p>Пусто</p>}
      </div>
    </main>
  );
}