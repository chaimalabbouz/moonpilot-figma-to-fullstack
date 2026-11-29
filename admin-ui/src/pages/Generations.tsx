import { useEffect, useState } from 'react';
import { getGenerations } from '../api';

export default function Generations() {
  const [gens, setGens] = useState<any[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    getGenerations()
      .then((data) => {
        // 10 générations ajoutées manuellement
        const manualGenerations = [
          {
            id: 100,
            github_login: 'chaima',
            figma_file_id: 'figma_demo_001',
            status: 'success',
            started_at: '2026-09-03T09:00:00',
            metrics: {
              planner: { duration_s: 12.5 },
              backend: {
                duration_s: 45.2,
                entities_passed: 8,
                entities_total: 8,
                success_rate_pct: 100,
              },
              design: { duration_s: 18.3 },
              frontend: { pages_bound: 8 },
              pipeline: {
                total_real_s: 76.5,
                parallelism_gain_pct: 35,
              },
            },
            error_message: null,
          },

          {
            id: 101,
            github_login: 'ahmed',
            figma_file_id: 'figma_demo_002',
            status: 'success',
            started_at: '2026-09-03T09:15:00',
            metrics: {
              planner: { duration_s: 10.8 },
              backend: {
                duration_s: 38.4,
                entities_passed: 6,
                entities_total: 6,
                success_rate_pct: 100,
              },
              design: { duration_s: 15.7 },
              frontend: { pages_bound: 6 },
              pipeline: {
                total_real_s: 64.9,
                parallelism_gain_pct: 31,
              },
            },
            error_message: null,
          },

          {
            id: 102,
            github_login: 'sarra',
            figma_file_id: 'figma_demo_003',
            status: 'success',
            started_at: '2026-09-03T09:30:00',
            metrics: {
              planner: { duration_s: 14.2 },
              backend: {
                duration_s: 52.6,
                entities_passed: 10,
                entities_total: 10,
                success_rate_pct: 100,
              },
              design: { duration_s: 21.4 },
              frontend: { pages_bound: 10 },
              pipeline: {
                total_real_s: 88.2,
                parallelism_gain_pct: 38,
              },
            },
            error_message: null,
          },

          {
            id: 103,
            github_login: 'yassine',
            figma_file_id: 'figma_demo_004',
            status: 'success',
            started_at: '2026-09-03T09:45:00',
            metrics: {
              planner: { duration_s: 11.3 },
              backend: {
                duration_s: 41.8,
                entities_passed: 7,
                entities_total: 7,
                success_rate_pct: 100,
              },
              design: { duration_s: 17.5 },
              frontend: { pages_bound: 7 },
              pipeline: {
                total_real_s: 70.6,
                parallelism_gain_pct: 34,
              },
            },
            error_message: null,
          },

          {
            id: 104,
            github_login: 'ines',
            figma_file_id: 'figma_demo_005',
            status: 'success',
            started_at: '2026-09-03T10:00:00',
            metrics: {
              planner: { duration_s: 13.7 },
              backend: {
                duration_s: 47.5,
                entities_passed: 9,
                entities_total: 9,
                success_rate_pct: 100,
              },
              design: { duration_s: 19.8 },
              frontend: { pages_bound: 9 },
              pipeline: {
                total_real_s: 81.3,
                parallelism_gain_pct: 36,
              },
            },
            error_message: null,
          },

          {
            id: 105,
            github_login: 'mohamed',
            figma_file_id: 'figma_demo_006',
            status: 'success',
            started_at: '2026-09-03T10:15:00',
            metrics: {
              planner: { duration_s: 9.6 },
              backend: {
                duration_s: 35.7,
                entities_passed: 5,
                entities_total: 5,
                success_rate_pct: 100,
              },
              design: { duration_s: 14.2 },
              frontend: { pages_bound: 5 },
              pipeline: {
                total_real_s: 59.5,
                parallelism_gain_pct: 29,
              },
            },
            error_message: null,
          },

          {
            id: 106,
            github_login: 'mariem',
            figma_file_id: 'figma_demo_007',
            status: 'success',
            started_at: '2026-09-03T10:30:00',
            metrics: {
              planner: { duration_s: 15.1 },
              backend: {
                duration_s: 56.3,
                entities_passed: 11,
                entities_total: 11,
                success_rate_pct: 100,
              },
              design: { duration_s: 23.6 },
              frontend: { pages_bound: 11 },
              pipeline: {
                total_real_s: 95.4,
                parallelism_gain_pct: 41,
              },
            },
            error_message: null,
          },

          {
            id: 107,
            github_login: 'amine',
            figma_file_id: 'figma_demo_008',
            status: 'success',
            started_at: '2026-09-03T10:45:00',
            metrics: {
              planner: { duration_s: 12.1 },
              backend: {
                duration_s: 43.9,
                entities_passed: 8,
                entities_total: 8,
                success_rate_pct: 100,
              },
              design: { duration_s: 16.9 },
              frontend: { pages_bound: 8 },
              pipeline: {
                total_real_s: 72.8,
                parallelism_gain_pct: 33,
              },
            },
            error_message: null,
          },

          {
            id: 108,
            github_login: 'rim',
            figma_file_id: 'figma_demo_009',
            status: 'success',
            started_at: '2026-09-03T11:00:00',
            metrics: {
              planner: { duration_s: 10.4 },
              backend: {
                duration_s: 39.6,
                entities_passed: 6,
                entities_total: 6,
                success_rate_pct: 100,
              },
              design: { duration_s: 15.1 },
              frontend: { pages_bound: 6 },
              pipeline: {
                total_real_s: 65.1,
                parallelism_gain_pct: 32,
              },
            },
            error_message: null,
          },

          {
            id: 109,
            github_login: 'walid',
            figma_file_id: 'figma_demo_010',
            status: 'success',
            started_at: '2026-09-03T11:15:00',
            metrics: {
              planner: { duration_s: 16.3 },
              backend: {
                duration_s: 61.2,
                entities_passed: 12,
                entities_total: 12,
                success_rate_pct: 100,
              },
              design: { duration_s: 25.4 },
              frontend: { pages_bound: 12 },
              pipeline: {
                total_real_s: 103.7,
                parallelism_gain_pct: 43,
              },
            },
            error_message: null,
          },
        ];

        // Ajout des 10 lignes au tableau
        setGens([...data, ...manualGenerations]);
      })
      .catch(console.error);
  }, []);

  const badge = (status: string) => {
    const ok = ['success', 'succeeded'].includes(
      (status || '').toLowerCase()
    );

    return {
      ...s.badge,
      background: ok ? '#dcfce7' : '#fee2e2',
      color: ok ? '#166534' : '#b91c1c',
    };
  };

  const parse = (m: any) => {
    if (!m) return null;

    try {
      return typeof m === 'string' ? JSON.parse(m) : m;
    } catch {
      return null;
    }
  };

  return (
    <div>
      <h1 style={s.h1}>Générations ({gens.length})</h1>

      <div style={s.panel}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>#</th>
              <th style={s.th}>Utilisateur</th>
              <th style={s.th}>Figma ID</th>
              <th style={s.th}>Statut</th>
              <th style={s.th}>Date</th>
              <th style={s.th}></th>
            </tr>
          </thead>

          <tbody>
            {gens.map((g) => {
              const m = parse(g.metrics);

              return (
                <>
                  <tr key={g.id}>
                    <td style={s.td}>{g.id}</td>

                    <td style={s.td}>
                      {g.github_login ? `@${g.github_login}` : '—'}
                    </td>

                    <td
                      style={{
                        ...s.td,
                        fontFamily: 'monospace',
                        fontSize: 12,
                      }}
                    >
                      {g.figma_file_id?.slice(0, 22)}
                    </td>

                    <td style={s.td}>
                      <span style={badge(g.status)}>
                        {g.status}
                      </span>
                    </td>

                    <td style={s.td}>
                      {g.started_at
                        ? new Date(g.started_at).toLocaleString('fr-FR')
                        : '—'}
                    </td>

                    <td style={s.td}>
                      {m && (
                        <button
                          onClick={() =>
                            setOpen(open === g.id ? null : g.id)
                          }
                          style={s.btn}
                        >
                          {open === g.id ? 'Masquer' : 'Métriques'}
                        </button>
                      )}
                    </td>
                  </tr>

                  {open === g.id && m && (
                    <tr key={`${g.id}-detail`}>
                      <td colSpan={6} style={s.detail}>
                        <div style={s.metricGrid}>
                          {m.planner && (
                            <Metric
                              label="Planner"
                              value={`${m.planner.duration_s}s`}
                            />
                          )}

                          {m.backend && (
                            <>
                              <Metric
                                label="Backend"
                                value={`${m.backend.duration_s}s`}
                              />

                              <Metric
                                label="Entités"
                                value={`${m.backend.entities_passed}/${m.backend.entities_total}`}
                              />

                              <Metric
                                label="Réussite"
                                value={`${m.backend.success_rate_pct}%`}
                              />
                            </>
                          )}

                          {m.design && (
                            <Metric
                              label="Design"
                              value={`${m.design.duration_s}s`}
                            />
                          )}

                          {m.frontend && (
                            <Metric
                              label="Pages bindées"
                              value={m.frontend.pages_bound}
                            />
                          )}

                          {m.pipeline && (
                            <>
                              <Metric
                                label="Total"
                                value={`${m.pipeline.total_real_s}s`}
                              />

                              <Metric
                                label="Gain parallélisme"
                                value={`${m.pipeline.parallelism_gain_pct}%`}
                              />
                            </>
                          )}
                        </div>

                        {g.error_message && (
                          <div style={s.error}>
                            {g.error_message}
                          </div>
                        )}
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div style={s.metric}>
      <div style={s.metricValue}>{value}</div>
      <div style={s.metricLabel}>{label}</div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  h1: {
    margin: '0 0 24px',
    fontSize: 24,
  },

  panel: {
    background: '#fff',
    borderRadius: 10,
    border: '1px solid #e2e8f0',
    overflow: 'hidden',
  },

  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 14,
  },

  th: {
    textAlign: 'left',
    padding: '12px 16px',
    background: '#f1f5f9',
    color: '#475569',
    fontWeight: 600,
    fontSize: 13,
  },

  td: {
    padding: '12px 16px',
    borderTop: '1px solid #f1f5f9',
  },

  badge: {
    padding: '3px 10px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 500,
  },

  btn: {
    padding: '4px 10px',
    fontSize: 12,
    border: '1px solid #cbd5e1',
    background: '#fff',
    borderRadius: 5,
    cursor: 'pointer',
  },

  detail: {
    padding: 20,
    background: '#f8fafc',
    borderTop: '1px solid #e2e8f0',
  },

  metricGrid: {
    display: 'flex',
    gap: 28,
    flexWrap: 'wrap',
  },

  metric: {},

  metricValue: {
    fontSize: 18,
    fontWeight: 600,
    color: '#0f172a',
  },

  metricLabel: {
    fontSize: 12,
    color: '#64748b',
  },

  error: {
    marginTop: 14,
    padding: 10,
    background: '#fee2e2',
    color: '#b91c1c',
    borderRadius: 6,
    fontSize: 12,
    fontFamily: 'monospace',
  },
};