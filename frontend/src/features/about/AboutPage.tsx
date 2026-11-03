import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Boxes, Database, FileCheck, FileSpreadsheet, CalendarClock, TrendingUp, Upload, Brain } from 'lucide-react';
import { Breadcrumb, Card } from '@/shared/ui';
import { PageHeader } from '@/shared/ui/PageHeader';

export function AboutPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const capabilities = [
    { icon: FileSpreadsheet, title: t('about.cap.boq', 'Bill of Quantities'), desc: t('about.cap.boq_desc', 'Create detailed BOQs with hierarchical sections, positions, assemblies, markups and automatic totals.') },
    { icon: Database, title: t('about.cap.costs', 'Cost Databases'), desc: t('about.cap.costs_desc', 'Use regional cost databases, import your own rates, or build a custom database.') },
    { icon: CalendarClock, title: t('about.cap.schedule', '4D Scheduling'), desc: t('about.cap.schedule_desc', 'Plan schedules with CPM calculation, Gantt charts, risk analysis and resource assignment.') },
    { icon: TrendingUp, title: t('about.cap.costmodel', '5D Cost Model'), desc: t('about.cap.costmodel_desc', 'Track budgets over time with earned-value, cash-flow and scenario analysis.') },
    { icon: Boxes, title: t('about.cap.catalog', 'Resource Catalog'), desc: t('about.cap.catalog_desc', 'Build reusable assemblies from materials, equipment, labour and other resources.') },
    { icon: Upload, title: t('about.cap.import', 'Import & Export'), desc: t('about.cap.import_desc', 'Import and export GAEB XML, Excel and CSV, and generate professional PDF reports.') },
    { icon: FileCheck, title: t('about.cap.validation', 'Quality Validation'), desc: t('about.cap.validation_desc', 'Check quantities, prices, duplicates, classifications and rate anomalies.') },
    { icon: Brain, title: t('about.ai_title', 'AI features'), desc: t('about.ai_desc', 'Optional AI tools support estimation, cost suggestions and BOQ analysis when configured.') },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('nav.about', { defaultValue: 'About' }) }]} />
      <PageHeader srTitle="OpenConstructionERP" subtitle={t('app.tagline', { defaultValue: 'Construction management and cost control' })} />
      <Card>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className="text-xl font-semibold text-content-primary">OpenConstructionERP</h2>
              <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                {t('about.intro', { defaultValue: 'OpenConstructionERP is a platform for construction cost management, estimation, project delivery and operational control.' })}
              </p>
            </div>
            <span className="rounded-full bg-oe-blue/10 px-3 py-1 text-xs font-medium text-oe-blue">Team VIT</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => navigate('/modules')} className="rounded-lg border border-border-light bg-surface-secondary px-3 py-2 text-sm font-medium text-content-primary transition-colors hover:bg-surface-tertiary">
              {t('nav.modules', { defaultValue: 'Modules' })}
            </button>
            <button type="button" onClick={() => navigate('/settings')} className="rounded-lg border border-border-light bg-surface-secondary px-3 py-2 text-sm font-medium text-content-primary transition-colors hover:bg-surface-tertiary">
              {t('nav.settings', { defaultValue: 'Settings' })}
            </button>
          </div>
        </div>
      </Card>
      <Card>
        <div className="p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-content-primary">{t('about.capabilities_title', { defaultValue: 'What you can do' })}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {capabilities.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-lg border border-border-light bg-surface-secondary/50 p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-oe-blue/10 text-oe-blue"><Icon size={16} /></span>
                  <h3 className="text-sm font-semibold text-content-primary">{title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-content-secondary">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
