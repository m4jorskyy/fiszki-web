"use client";

import React, { useState } from "react";
import type { StudyDirection } from "@/types";
import { usePreferences } from "@/context/PreferencesContext";

interface CreateDeckFormProps {
  onCreate: (
    name: string,
    description: string,
    studyDirection: StudyDirection
  ) => Promise<void>;
  onCancel: () => void;
}

export function CreateDeckForm({ onCreate, onCancel }: CreateDeckFormProps) {
  const { t } = usePreferences();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [studyDirection, setStudyDirection] =
    useState<StudyDirection>("front_to_back");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    try {
      await onCreate(name, description, studyDirection);
      setName("");
      setDescription("");
      setStudyDirection("front_to_back");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      className="index-card p-4 space-y-3 border-l-4 border-l-[var(--accent-cobalt)]"
    >
      <h3 className="font-serif-card text-base font-semibold">
        {t.decks.createTitle}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
            {t.decks.nameLabel}
          </label>
          <input
            type="text"
            required
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.decks.namePlaceholder}
            className="w-full min-h-[42px] px-3 py-1.5 rounded border border-[var(--border-paper)] bg-[var(--bg-elevated)] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
            {t.decks.descLabel}
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t.decks.descPlaceholder}
            className="w-full min-h-[42px] px-3 py-1.5 rounded border border-[var(--border-paper)] bg-[var(--bg-elevated)] text-sm"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
          {t.decks.studyDirectionLabel}
        </label>
        <select
          value={studyDirection}
          onChange={(e) => setStudyDirection(e.target.value as StudyDirection)}
          className="w-full sm:w-auto min-w-[240px] min-h-[42px] px-3 py-1.5 rounded border border-[var(--border-paper)] bg-[var(--bg-elevated)] text-sm"
        >
          <option value="front_to_back">
            {t.decks.directions.front_to_back}
          </option>
          <option value="back_to_front">
            {t.decks.directions.back_to_front}
          </option>
          <option value="mixed">{t.decks.directions.mixed}</option>
        </select>
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[40px] px-3.5 py-1.5 rounded border border-[var(--border-paper)] text-xs font-semibold"
        >
          {t.common.cancel}
        </button>
        <button
          type="submit"
          disabled={submitting || !name.trim()}
          className="min-h-[40px] px-4 py-1.5 rounded bg-[var(--accent-cobalt)] text-white text-xs font-semibold"
        >
          {t.decks.createAction}
        </button>
      </div>
    </form>
  );
}
