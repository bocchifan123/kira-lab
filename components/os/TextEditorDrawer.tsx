"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Pencil,
  RotateCcw,
  Save,
  X,
} from "lucide-react";
import {
  useSiteContent,
  type EditorTab,
} from "@/components/os/SiteContentProvider";
import { useOS } from "@/components/os/OSProvider";

const TABS: { id: EditorTab; label: string }[] = [
  { id: "general", label: "Général" },
  { id: "hero", label: "Accueil" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "gallery", label: "Galerie" },
  { id: "contact", label: "Contact" },
];

function Field({
  label,
  value,
  onChange,
  multiline = false,
  rows = 2,
  hint,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  multiline?: boolean;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-bold text-[#0F172A]">
        {label}
      </span>
      {multiline ? (
        <textarea
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs leading-relaxed text-[#0F172A] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] focus:border-[#0077FF] focus:outline-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0F172A] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] focus:border-[#0077FF] focus:outline-none"
        />
      )}
      {hint && (
        <span className="mt-0.5 block text-[10px] text-[#64748B]">{hint}</span>
      )}
    </label>
  );
}

export function TextEditorDrawer() {
  const {
    content,
    updateContent,
    editorOpen,
    editorTab,
    setEditorTab,
    closeEditor,
    canEdit,
    isDirty,
    saving,
    saveStatus,
    saveToProject,
    resetToDefaults,
    exportJson,
  } = useSiteContent();
  const { playSound } = useOS();

  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!canEdit) return null;

  const activeService =
    content.services[selectedServiceIdx] ?? content.services[0];
  const activeProject =
    content.galleryProjects[selectedProjectIdx] ?? content.galleryProjects[0];

  const handleSave = async () => {
    await saveToProject();
    playSound("success");
  };

  const handleReset = async () => {
    await resetToDefaults();
    setConfirmReset(false);
    playSound("click");
  };

  return (
    <AnimatePresence>
      {editorOpen && (
        <motion.aside
          aria-label="Éditeur de textes en direct"
          initial={{ x: "100%", opacity: 0.8 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.8 }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="aero-window fixed top-16 right-2 bottom-12 z-[1050] flex w-[calc(100%-1rem)] max-w-[430px] flex-col md:top-16 md:right-4 md:bottom-12"
        >
          {/* Titlebar */}
          <div className="aero-titlebar flex shrink-0 items-center justify-between gap-2 px-3 py-2 text-white">
            <div className="flex min-w-0 items-center gap-2">
              <Pencil className="h-3.5 w-3.5 shrink-0" />
              <span className="font-mono truncate text-xs font-bold">
                Editeur_Textes.exe
              </span>
              {isDirty && (
                <span className="rounded-full bg-[#FFD6E8] px-2 py-0.5 font-mono text-[9px] font-bold text-[#831843]">
                  Non sauvé
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={closeEditor}
              aria-label="Fermer l'éditeur"
              className="aero-control-orb aero-orb-close cursor-pointer"
            >
              <X className="h-3 w-3 stroke-[3]" />
            </button>
          </div>

          {/* Help banner */}
          <div className="shrink-0 border-b border-[#CBD5E1] bg-[#E0F2FE]/80 px-3 py-2 text-[11px] leading-snug text-[#0C4A6E]">
            Modifiez n&apos;importe quel texte ci-dessous : l&apos;aperçu se met à
            jour <strong>en direct</strong>. Cliquez sur{" "}
            <strong>Enregistrer</strong> pour sauvegarder définitivement.
          </div>

          {/* Tabs */}
          <div className="flex shrink-0 flex-wrap gap-1 border-b border-[#CBD5E1] bg-white/95 px-2.5 py-2">
            {TABS.map((t) => {
              const active = editorTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setEditorTab(t.id);
                    playSound("click");
                  }}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? "border-[#1E40AF] bg-[#1E40AF] text-white"
                      : "border-[#CBD5E1] bg-[#F5FAFF] text-[#334155] hover:border-[#38BDF8]"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Scrollable Form Body */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5FAFF] p-3.5">
            {editorTab === "general" && (
              <>
                <Field
                  label="Nom de la marque"
                  value={content.brand.name}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      brand: { ...p.brand, name: v },
                      legal: { ...p.legal, entityName: v },
                    }))
                  }
                />
                <Field
                  label="Nom court (barre des tâches)"
                  value={content.brand.shortName}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      brand: { ...p.brand, shortName: v },
                    }))
                  }
                />
                <Field
                  label="Accent japonais décoratif"
                  value={content.brand.jpSlogan}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      brand: { ...p.brand, jpSlogan: v },
                    }))
                  }
                />
                <Field
                  label="Zone d'intervention (courte)"
                  value={content.location.short}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      location: { ...p.location, short: v },
                    }))
                  }
                />
                <Field
                  label="Zone d'intervention (complète)"
                  value={content.location.full}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      location: { ...p.location, full: v },
                    }))
                  }
                />
                <Field
                  label="E-mail de contact affiché"
                  value={content.contact.email}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, email: v },
                    }))
                  }
                  hint="Pensez aussi à mettre à jour CONTACT_EMAIL dans .env.local pour Resend."
                />
                <Field
                  label="Délai de réponse"
                  value={content.contact.responseDelay}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, responseDelay: v },
                    }))
                  }
                />
                <Field
                  label="Note devis"
                  value={content.contact.quoteNote}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      contact: { ...p.contact, quoteNote: v },
                    }))
                  }
                />
                <Field
                  label="Pseudo Instagram"
                  value={content.social.instagramHandle}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      social: { ...p.social, instagramHandle: v },
                    }))
                  }
                />
                <Field
                  label="URL Instagram"
                  value={content.social.instagram}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      social: { ...p.social, instagram: v },
                    }))
                  }
                />
                <Field
                  label="Statut juridique / SIRET (Footer & Mentions)"
                  value={content.legal.status}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      legal: { ...p.legal, status: v },
                    }))
                  }
                />
                <Field
                  label="Note confidentialité footer"
                  value={content.sections.footer.privacyNote}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        footer: { ...p.sections.footer, privacyNote: v },
                      },
                    }))
                  }
                />
              </>
            )}

            {editorTab === "hero" && (
              <>
                <Field
                  label="Badge haut droite"
                  value={content.hero.topBadge}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      hero: { ...p.hero, topBadge: v },
                    }))
                  }
                />
                <Field
                  label="Badge atelier"
                  value={content.hero.workshopBadge}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      hero: { ...p.hero, workshopBadge: v },
                    }))
                  }
                />
                <Field
                  label="Sous-titre principal (accroche)"
                  value={content.hero.subtitle}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      hero: { ...p.hero, subtitle: v },
                    }))
                  }
                />
                <Field
                  label="Paragraphe de description (avant la zone)"
                  value={content.hero.descriptionPrefix}
                  multiline
                  rows={3}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      hero: { ...p.hero, descriptionPrefix: v },
                    }))
                  }
                />
                <Field
                  label="Bouton principal (CTA 1)"
                  value={content.hero.ctaPrimary}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      hero: { ...p.hero, ctaPrimary: v },
                    }))
                  }
                />
                <Field
                  label="Bouton secondaire (CTA 2)"
                  value={content.hero.ctaSecondary}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      hero: { ...p.hero, ctaSecondary: v },
                    }))
                  }
                />

                <div className="rounded-xl border border-[#CBD5E1] bg-white p-2.5 space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#1E40AF]">
                    3 Badges de réassurance
                  </p>
                  {content.trustBadges.map((b, i) => (
                    <div key={i} className="grid grid-cols-1 gap-1.5 border-t border-[#E2E8F0] pt-2 first:border-t-0 first:pt-0">
                      <Field
                        label={`Badge ${i + 1} — Titre`}
                        value={b.title}
                        onChange={(v) =>
                          updateContent((p) => ({
                            ...p,
                            trustBadges: p.trustBadges.map((item, idx) =>
                              idx === i ? { ...item, title: v } : item
                            ),
                          }))
                        }
                      />
                      <Field
                        label={`Badge ${i + 1} — Sous-texte`}
                        value={b.subtitle}
                        onChange={(v) =>
                          updateContent((p) => ({
                            ...p,
                            trustBadges: p.trustBadges.map((item, idx) =>
                              idx === i ? { ...item, subtitle: v } : item
                            ),
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#CBD5E1] bg-white p-2.5 space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#15803D]">
                    Mini-fenêtre Statut_Labo.exe
                  </p>
                  <Field
                    label="Statut"
                    value={content.contact.statusLabel}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        contact: { ...p.contact, statusLabel: v },
                      }))
                    }
                  />
                  <Field
                    label="Ligne d'info"
                    value={content.hero.statusLine}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, statusLine: v },
                      }))
                    }
                  />
                </div>

                <div className="rounded-xl border border-[#CBD5E1] bg-white p-2.5 space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#9D174D]">
                    Mini-fenêtre Totally_not_a_virus.exe
                  </p>
                  <Field
                    label="Titre"
                    value={content.hero.virusTitle}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, virusTitle: v },
                      }))
                    }
                  />
                  <Field
                    label="Sous-texte"
                    value={content.hero.virusSubtitle}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, virusSubtitle: v },
                      }))
                    }
                  />
                  <Field
                    label="Texte du bouton"
                    value={content.hero.virusButton}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, virusButton: v },
                      }))
                    }
                  />
                </div>
              </>
            )}

            {editorTab === "services" && activeService && (
              <>
                <Field
                  label="Titre de la section Services"
                  value={content.sections.services.title}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        services: { ...p.sections.services, title: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Sous-titre de la section"
                  value={content.sections.services.subtitle}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        services: { ...p.sections.services, subtitle: v },
                      },
                    }))
                  }
                />

                <div className="rounded-xl border border-[#CBD5E1] bg-white p-2.5 space-y-2.5">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[10px] font-bold uppercase text-[#1E40AF]">
                      Choisir le service à modifier
                    </span>
                    <select
                      value={selectedServiceIdx}
                      onChange={(e) =>
                        setSelectedServiceIdx(Number(e.target.value))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] bg-[#F5FAFF] px-2.5 py-1.5 text-xs font-bold text-[#0F172A]"
                    >
                      {content.services.map((s, idx) => (
                        <option key={s.id} value={idx}>
                          {s.exeName} — {s.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <Field
                    label="Titre du service"
                    value={activeService.title}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        services: p.services.map((s, idx) =>
                          idx === selectedServiceIdx ? { ...s, title: v } : s
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Description"
                    value={activeService.leadText}
                    multiline
                    rows={3}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        services: p.services.map((s, idx) =>
                          idx === selectedServiceIdx ? { ...s, leadText: v } : s
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Délai indicatif"
                    value={activeService.turnaround}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        services: p.services.map((s, idx) =>
                          idx === selectedServiceIdx
                            ? { ...s, turnaround: v }
                            : s
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Garantie"
                    value={activeService.warranty}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        services: p.services.map((s, idx) =>
                          idx === selectedServiceIdx ? { ...s, warranty: v } : s
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Opérations réalisées (1 par ligne)"
                    value={activeService.capabilities.join("\n")}
                    multiline
                    rows={4}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        services: p.services.map((s, idx) =>
                          idx === selectedServiceIdx
                            ? {
                                ...s,
                                capabilities: v
                                  .split("\n")
                                  .filter((line) => line.length > 0),
                              }
                            : s
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Appareils fréquents (1 par ligne)"
                    value={activeService.devices.join("\n")}
                    multiline
                    rows={3}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        services: p.services.map((s, idx) =>
                          idx === selectedServiceIdx
                            ? {
                                ...s,
                                devices: v
                                  .split("\n")
                                  .filter((line) => line.length > 0),
                              }
                            : s
                        ),
                      }))
                    }
                  />

                  {activeService.subSections &&
                    activeService.subSections.map((sub, subIdx) => (
                      <div
                        key={subIdx}
                        className="space-y-2 border-t border-[#E2E8F0] pt-2.5"
                      >
                        <Field
                          label={`Sous-section ${subIdx + 1} — Titre`}
                          value={sub.label}
                          onChange={(v) =>
                            updateContent((p) => ({
                              ...p,
                              services: p.services.map((s, idx) =>
                                idx === selectedServiceIdx && s.subSections
                                  ? {
                                      ...s,
                                      subSections: s.subSections.map((ss, j) =>
                                        j === subIdx ? { ...ss, label: v } : ss
                                      ),
                                    }
                                  : s
                              ),
                            }))
                          }
                        />
                        <Field
                          label={`Sous-section ${subIdx + 1} — Liste (1 par ligne)`}
                          value={sub.items.join("\n")}
                          multiline
                          rows={4}
                          onChange={(v) =>
                            updateContent((p) => ({
                              ...p,
                              services: p.services.map((s, idx) =>
                                idx === selectedServiceIdx && s.subSections
                                  ? {
                                      ...s,
                                      subSections: s.subSections.map((ss, j) =>
                                        j === subIdx
                                          ? {
                                              ...ss,
                                              items: v
                                                .split("\n")
                                                .filter((line) => line.length > 0),
                                            }
                                          : ss
                                      ),
                                    }
                                  : s
                              ),
                            }))
                          }
                        />
                      </div>
                    ))}
                </div>
              </>
            )}

            {editorTab === "process" && (
              <>
                <Field
                  label="Titre de la section Process"
                  value={content.sections.process.title}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        process: { ...p.sections.process, title: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Sous-titre de la section"
                  value={content.sections.process.subtitle}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        process: { ...p.sections.process, subtitle: v },
                      },
                    }))
                  }
                />

                {content.processSteps.map((step, i) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-[#CBD5E1] bg-white p-2.5 space-y-2"
                  >
                    <p className="font-mono text-[10px] font-bold uppercase text-[#15803D]">
                      Étape 0{step.step}
                    </p>
                    <Field
                      label="Titre"
                      value={step.title}
                      onChange={(v) =>
                        updateContent((p) => ({
                          ...p,
                          processSteps: p.processSteps.map((s, idx) =>
                            idx === i ? { ...s, title: v } : s
                          ),
                        }))
                      }
                    />
                    <Field
                      label="Résumé court"
                      value={step.summary}
                      onChange={(v) =>
                        updateContent((p) => ({
                          ...p,
                          processSteps: p.processSteps.map((s, idx) =>
                            idx === i ? { ...s, summary: v } : s
                          ),
                        }))
                      }
                    />
                    <Field
                      label="Description"
                      value={step.detail}
                      multiline
                      rows={2}
                      onChange={(v) =>
                        updateContent((p) => ({
                          ...p,
                          processSteps: p.processSteps.map((s, idx) =>
                            idx === i ? { ...s, detail: v } : s
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </>
            )}

            {editorTab === "gallery" && activeProject && (
              <>
                <Field
                  label="Titre de la section Galerie"
                  value={content.sections.gallery.title}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        gallery: { ...p.sections.gallery, title: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Sous-titre de la section"
                  value={content.sections.gallery.subtitle}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        gallery: { ...p.sections.gallery, subtitle: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Note en bas de galerie"
                  value={content.sections.gallery.footnote}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        gallery: { ...p.sections.gallery, footnote: v },
                      },
                    }))
                  }
                />

                <div className="rounded-xl border border-[#CBD5E1] bg-white p-2.5 space-y-2.5">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[10px] font-bold uppercase text-[#5B21B6]">
                      Choisir le projet à modifier
                    </span>
                    <select
                      value={selectedProjectIdx}
                      onChange={(e) =>
                        setSelectedProjectIdx(Number(e.target.value))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] bg-[#F5FAFF] px-2.5 py-1.5 text-xs font-bold text-[#0F172A]"
                    >
                      {content.galleryProjects.map((pr, idx) => (
                        <option key={pr.id} value={idx}>
                          {pr.code} — {pr.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <Field
                    label="Titre du projet"
                    value={activeProject.title}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        galleryProjects: p.galleryProjects.map((pr, idx) =>
                          idx === selectedProjectIdx ? { ...pr, title: v } : pr
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Appareil"
                    value={activeProject.device}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        galleryProjects: p.galleryProjects.map((pr, idx) =>
                          idx === selectedProjectIdx ? { ...pr, device: v } : pr
                        ),
                      }))
                    }
                  />
                  <Field
                    label="Délai"
                    value={activeProject.turnaround}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        galleryProjects: p.galleryProjects.map((pr, idx) =>
                          idx === selectedProjectIdx
                            ? { ...pr, turnaround: v }
                            : pr
                        ),
                      }))
                    }
                  />
                  <Field
                    label="1. Panne initiale"
                    value={activeProject.fault}
                    multiline
                    rows={2}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        galleryProjects: p.galleryProjects.map((pr, idx) =>
                          idx === selectedProjectIdx ? { ...pr, fault: v } : pr
                        ),
                      }))
                    }
                  />
                  <Field
                    label="2. Intervention réalisée"
                    value={activeProject.intervention}
                    multiline
                    rows={3}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        galleryProjects: p.galleryProjects.map((pr, idx) =>
                          idx === selectedProjectIdx
                            ? { ...pr, intervention: v }
                            : pr
                        ),
                      }))
                    }
                  />
                  <Field
                    label="3. Résultat"
                    value={activeProject.result}
                    multiline
                    rows={2}
                    onChange={(v) =>
                      updateContent((p) => ({
                        ...p,
                        galleryProjects: p.galleryProjects.map((pr, idx) =>
                          idx === selectedProjectIdx ? { ...pr, result: v } : pr
                        ),
                      }))
                    }
                  />
                </div>
              </>
            )}

            {editorTab === "contact" && (
              <>
                <Field
                  label="Titre section Contact"
                  value={content.sections.contact.title}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        contact: { ...p.sections.contact, title: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Sous-titre section Contact"
                  value={content.sections.contact.subtitle}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        contact: { ...p.sections.contact, subtitle: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Titre encadré RGPD"
                  value={content.sections.contact.rgpdTitle}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        contact: { ...p.sections.contact, rgpdTitle: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Texte encadré RGPD"
                  value={content.sections.contact.rgpdNote}
                  multiline
                  rows={3}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        contact: { ...p.sections.contact, rgpdNote: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Titre fenêtre modale"
                  value={content.sections.contact.modalTitle}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        contact: { ...p.sections.contact, modalTitle: v },
                      },
                    }))
                  }
                />
                <Field
                  label="Sous-titre fenêtre modale"
                  value={content.sections.contact.modalSubtitle}
                  multiline
                  rows={2}
                  onChange={(v) =>
                    updateContent((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        contact: { ...p.sections.contact, modalSubtitle: v },
                      },
                    }))
                  }
                />
              </>
            )}
          </div>

          {/* Sticky Footer Actions */}
          <div className="shrink-0 space-y-2 border-t-2 border-[#CBD5E1] bg-white p-3">
            {saveStatus.type === "saved" && (
              <div
                role="status"
                className="flex items-center gap-1.5 rounded-lg border border-[#16A34A]/40 bg-[#DCFCE7] px-2.5 py-1.5 text-[11px] font-bold text-[#14532D]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                {saveStatus.message}
              </div>
            )}
            {saveStatus.type === "error" && (
              <div
                role="alert"
                className="flex items-center gap-1.5 rounded-lg border border-[#E11D48]/40 bg-[#FFF1F2] px-2.5 py-1.5 text-[11px] font-bold text-[#881337]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {saveStatus.message}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="aero-gloss-btn aero-gloss-mint flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Enregistrer
              </button>

              <button
                type="button"
                onClick={exportJson}
                title="Télécharger une copie JSON"
                className="aero-gloss-btn aero-gloss-glass cursor-pointer rounded-full px-3 py-2 text-[11px] font-bold"
              >
                <Download className="h-3.5 w-3.5" />
                JSON
              </button>

              {confirmReset ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleReset}
                  className="cursor-pointer rounded-full border border-[#BE123C] bg-[#FFE4E6] px-3 py-2 text-[11px] font-bold text-[#881337]"
                >
                  Confirmer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  title="Revenir aux textes d'origine"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#CBD5E1] bg-white px-2.5 py-2 text-[11px] font-bold text-[#475569] hover:border-[#E11D48] hover:text-[#BE123C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
