"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { siteConfig, type SiteContent } from "@/lib/site-config";

const EDITOR_SESSION_KEY = "kira_editor_session_v1";

interface PersistedEditorState {
  open: boolean;
  tab: EditorTab;
  saveStatus?: SaveStatus;
  ts?: number;
}

export type EditorTab =
  | "general"
  | "hero"
  | "services"
  | "process"
  | "gallery"
  | "contact";

interface SaveStatus {
  type: "idle" | "saved" | "error";
  message?: string;
}

interface SiteContentContextValue {
  content: SiteContent;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  editorOpen: boolean;
  editorTab: EditorTab;
  setEditorTab: (tab: EditorTab) => void;
  openEditor: (tab?: EditorTab) => void;
  closeEditor: () => void;
  canEdit: boolean;
  isDirty: boolean;
  saving: boolean;
  saveStatus: SaveStatus;
  clearSaveStatus: () => void;
  saveToProject: () => Promise<void>;
  resetToDefaults: () => Promise<void>;
  exportJson: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const canEdit = process.env.NODE_ENV !== "production";

  const [content, setContent] = useState<SiteContent>(siteConfig);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>("general");
  const [isDirty, setIsDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>({ type: "idle" });

  // Restore drawer state & one-shot save confirmation after HMR reload
  useEffect(() => {
    if (!canEdit) return;
    try {
      const raw = window.sessionStorage.getItem(EDITOR_SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as PersistedEditorState;
      const isFresh = typeof saved.ts === "number" && Date.now() - saved.ts < 15000;
      if (isFresh && saved.open) {
        setEditorOpen(true);
        if (saved.tab) setEditorTab(saved.tab);
        if (saved.saveStatus && saved.saveStatus.type !== "idle") {
          setSaveStatus(saved.saveStatus);
        }
      }
      window.sessionStorage.removeItem(EDITOR_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [canEdit]);

  const persistEditorSession = useCallback(
    (status: SaveStatus) => {
      try {
        const payload: PersistedEditorState = {
          open: editorOpen,
          tab: editorTab,
          saveStatus: status,
          ts: Date.now(),
        };
        window.sessionStorage.setItem(
          EDITOR_SESSION_KEY,
          JSON.stringify(payload)
        );
      } catch {
        // Ignore storage errors
      }
    },
    [editorOpen, editorTab]
  );

  const updateContent = useCallback(
    (updater: (prev: SiteContent) => SiteContent) => {
      setContent((prev) => updater(prev));
      setIsDirty(true);
      setSaveStatus({ type: "idle" });
    },
    []
  );

  const openEditor = useCallback(
    (tab?: EditorTab) => {
      if (!canEdit) return;
      if (tab) setEditorTab(tab);
      setEditorOpen(true);
    },
    [canEdit]
  );

  const closeEditor = useCallback(() => {
    setEditorOpen(false);
  }, []);

  const clearSaveStatus = useCallback(() => {
    setSaveStatus({ type: "idle" });
  }, []);

  const saveToProject = useCallback(async () => {
    if (!canEdit) return;
    setSaving(true);
    setSaveStatus({ type: "idle" });
    persistEditorSession({
      type: "saved",
      message: "Enregistré dans data/site-content.json !",
    });
    try {
      const res = await fetch("/api/editor/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        try {
          window.sessionStorage.removeItem(EDITOR_SESSION_KEY);
        } catch {
          // Ignore storage errors
        }
        setSaveStatus({
          type: "error",
          message:
            data.message || "Erreur lors de la sauvegarde dans le projet.",
        });
        return;
      }
      setIsDirty(false);
      setSaveStatus({
        type: "saved",
        message: "Enregistré dans data/site-content.json !",
      });
    } catch {
      try {
        window.sessionStorage.removeItem(EDITOR_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
      setSaveStatus({
        type: "error",
        message: "Impossible de contacter le serveur local.",
      });
    } finally {
      setSaving(false);
    }
  }, [canEdit, content, persistEditorSession]);

  const resetToDefaults = useCallback(async () => {
    if (!canEdit) return;
    setSaving(true);
    setSaveStatus({ type: "idle" });
    persistEditorSession({
      type: "saved",
      message: "Textes d'origine restaurés.",
    });
    try {
      const res = await fetch("/api/editor/reset", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        content?: SiteContent;
      };
      if (!res.ok || !data.ok || !data.content) {
        try {
          window.sessionStorage.removeItem(EDITOR_SESSION_KEY);
        } catch {
          // Ignore storage errors
        }
        setSaveStatus({
          type: "error",
          message:
            data.message || "Impossible de réinitialiser les textes d'origine.",
        });
        return;
      }
      setContent(data.content);
      setIsDirty(false);
      setSaveStatus({
        type: "saved",
        message: "Textes d'origine restaurés.",
      });
    } catch {
      try {
        window.sessionStorage.removeItem(EDITOR_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
      setSaveStatus({
        type: "error",
        message: "Impossible de contacter le serveur local.",
      });
    } finally {
      setSaving(false);
    }
  }, [canEdit, persistEditorSession]);

  const exportJson = useCallback(() => {
    try {
      const blob = new Blob([JSON.stringify(content, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "site-content.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setSaveStatus({
        type: "error",
        message: "Impossible d'exporter le fichier JSON.",
      });
    }
  }, [content]);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        updateContent,
        editorOpen,
        editorTab,
        setEditorTab,
        openEditor,
        closeEditor,
        canEdit,
        isDirty,
        saving,
        saveStatus,
        clearSaveStatus,
        saveToProject,
        resetToDefaults,
        exportJson,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}
