"use client";

import { useState, type ReactNode } from "react";

import { EmptyState } from "@/components/ui/empty-state";

type ItemListEditorProps<T extends { id: string }> = {
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  getTitle: (item: T) => string;
  getSubtitle?: (item: T) => string;
  isEmpty: (item: T) => boolean;
  renderForm: (props: {
    item: T;
    update: (patch: Partial<T>) => void;
    onClose: () => void;
    onRemove: () => void;
  }) => ReactNode;
  addLabel: string;
  emptyMessage: string;
};

export function ItemListEditor<T extends { id: string }>({
  items,
  onChange,
  createItem,
  getTitle,
  getSubtitle,
  isEmpty,
  renderForm,
  addLabel,
  emptyMessage,
}: ItemListEditorProps<T>) {
  const [editingId, setEditingId] = useState<string | null>(null);

  function updateItem(id: string, patch: Partial<T>) {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  }

  function closeEditor(id: string) {
    const item = items.find((entry) => entry.id === id);
    if (item && isEmpty(item)) {
      removeItem(id);
    }
    setEditingId(null);
  }

  function handleAdd() {
    const item = createItem();
    onChange([...items, item]);
    setEditingId(item.id);
  }

  return (
    <div className="item-list">
      {items.length === 0 && editingId === null && <EmptyState message={emptyMessage} />}

      {items.map((item) => {
        const isEditing = editingId === item.id;
        const title = getTitle(item);
        const subtitle = getSubtitle?.(item);

        return (
          <div key={item.id} className="item-list__entry">
            {!isEditing ? (
              <div className="item-list__row">
                <div className="item-list__summary">
                  <p className="item-list__title">{title || "Sem título"}</p>
                  {subtitle ? <p className="item-list__meta">{subtitle}</p> : null}
                </div>
                <div className="item-list__actions">
                  <button
                    type="button"
                    className="admin-button admin-button--sm admin-button--ghost"
                    onClick={() => setEditingId(item.id)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="admin-button admin-button--sm admin-button--ghost"
                    onClick={() => removeItem(item.id)}
                  >
                    Remover
                  </button>
                </div>
              </div>
            ) : (
              <div className="item-list__form admin-block">
                {renderForm({
                  item,
                  update: (patch) => updateItem(item.id, patch),
                  onClose: () => closeEditor(item.id),
                  onRemove: () => removeItem(item.id),
                })}
              </div>
            )}
          </div>
        );
      })}

      {editingId === null && (
        <button type="button" className="admin-button admin-button--ghost item-list__add" onClick={handleAdd}>
          {addLabel}
        </button>
      )}
    </div>
  );
}
