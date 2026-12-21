import {useState} from 'react';
import {ArrowRight, ChevronDown, ChevronUp, FileSpreadsheet} from 'lucide-react';
import {Link} from './Router';
import {YAA_ERP_META, YAA_ERP_SUITES, type ErpSuite} from '../data/products';

interface YaaErpShowcaseProps {
  compact?: boolean;
  id?: string;
}

export function YaaErpShowcase({compact = false, id = 'yaa-erp'}: YaaErpShowcaseProps) {
  const [activeSuiteId, setActiveSuiteId] = useState<ErpSuite['id']>('client-management');
  const [showAllReports, setShowAllReports] = useState<boolean>(!compact);

  const activeSuite = YAA_ERP_SUITES.find((suite) => suite.id === activeSuiteId) ?? YAA_ERP_SUITES[0];

  return (
    <div id={id} className="bg-white border border-[#DFE2E9]">
      {/* Header band */}
      <div className="bg-[#080131] text-white p-7 sm:p-10 lg:p-12 border-b border-[#080131]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[12px] text-[#FFB14D]">
              07 · {YAA_ERP_META.category}
            </p>
            <h3 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.03em] leading-[1.1]">
              {YAA_ERP_META.name}
            </h3>
            <p className="text-[15.5px] leading-relaxed text-white/80 max-w-2xl">
              {YAA_ERP_META.overview}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/consultation?service=Yaa%20ERP%20Demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-[#080131] bg-[#FF8E01] hover:bg-[#FFB14D] transition-colors whitespace-nowrap"
            >
              <span>Request a Yaa ERP Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Suite switcher tabs */}
        <div
          role="tablist"
          aria-label="Yaa ERP suites"
          className="mt-9 pt-6 border-t border-white/15 flex flex-wrap gap-3"
        >
          {YAA_ERP_SUITES.map((suite) => {
            const isSelected = suite.id === activeSuite.id;
            return (
              <button
                key={suite.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveSuiteId(suite.id);
                  if (suite.id === 'sale-management') {
                    setShowAllReports(true);
                  }
                }}
                className={`px-5 py-3 text-[13.5px] font-semibold transition-colors whitespace-nowrap border ${
                  isSelected
                    ? 'bg-[#FF8E01] text-[#080131] border-[#FF8E01]'
                    : 'bg-transparent text-white/80 border-white/25 hover:border-white hover:text-white'
                }`}
              >
                {suite.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active suite panel */}
      <div role="tabpanel" className="p-7 sm:p-10 lg:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[#DFE2E9] items-end">
          <div className="lg:col-span-7 space-y-2">
            <h4 className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#080131]">
              {activeSuite.label}
            </h4>
            <p className="text-[15px] leading-relaxed text-[#4A5162]">{activeSuite.subtitle}</p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="font-mono text-[12px] text-[#B85D00]">{activeSuite.audience}</p>
          </div>
        </div>

        {/* Structured module groups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
          {activeSuite.groups.map((group, groupIdx) => (
            <div key={group.title} className="space-y-5">
              <div className="pb-3 border-b border-[#080131]">
                <p className="font-mono text-[11px] text-[#B85D00] tabular-nums mb-1">
                  {String(groupIdx + 1).padStart(2, '0')}
                </p>
                <h5 className="font-display text-[18px] font-bold tracking-[-0.015em] text-[#080131]">
                  {group.title}
                </h5>
              </div>
              <ul className="space-y-5">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-1.5">
                    <h6 className="font-display text-[14.5px] font-semibold text-[#080131]">
                      {item.name}
                    </h6>
                    <p className="text-[13.5px] leading-relaxed text-[#4A5162]">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 52 Built-In Reports section (Sale Management Suite) */}
        {activeSuite.reports && (
          <div className="pt-8 border-t border-[#DFE2E9] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <FileSpreadsheet className="w-5 h-5 text-[#B85D00] shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#080131]">
                    {activeSuite.reports.headline}
                  </h5>
                  <p className="text-[13.5px] text-[#52596A] mt-0.5">{activeSuite.reports.note}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAllReports((prev) => !prev)}
                aria-expanded={showAllReports}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-[#080131] border border-[#DFE2E9] hover:border-[#080131] transition-colors self-start sm:self-auto whitespace-nowrap"
              >
                <span>{showAllReports ? 'Collapse Report Categories' : 'View Report Categories'}</span>
                {showAllReports ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            {showAllReports && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DFE2E9] border border-[#DFE2E9]">
                {activeSuite.reports.categories.map((cat) => (
                  <div key={cat.name} className="bg-[#F6F7F9] p-6 space-y-3">
                    <h6 className="font-display text-[15px] font-bold text-[#080131] pb-2 border-b border-[#DFE2E9]">
                      {cat.name}
                    </h6>
                    <ul className="space-y-1.5 text-[13.5px] text-[#4A5162]">
                      {cat.items.map((item) => (
                        <li key={item} className="leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Footer prompt */}
        <div className="pt-6 border-t border-[#ECEEF2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13.5px] text-[#52596A]">
            Available as standalone suites or integrated together with role-scoped admin dashboards and CSV/Excel exports.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveSuiteId(
                  activeSuite.id === 'client-management' ? 'sale-management' : 'client-management',
                )
              }
              className="text-[13.5px] font-semibold text-[#B85D00] hover:text-[#080131] transition-colors whitespace-nowrap"
            >
              Switch to {activeSuite.id === 'client-management' ? 'Sale Management Suite →' : 'Client Management Suite →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
