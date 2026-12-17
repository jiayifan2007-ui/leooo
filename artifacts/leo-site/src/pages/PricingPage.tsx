import { Fragment, useState } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Minus,
  Plus,
  Star,
  Zap,
} from 'lucide-react';

// 方案和产品共用同一组标识，避免价格与产品错配。
type TierId = 'restaurant' | 'store' | 'warehouse' | 'erp';
type ProductId = 'restaurant' | 'store' | 'warehouse' | 'erp' | 'loyalty';
// 配件标识覆盖硬件、扫码点餐方案及服务员点餐设备。
type HardwareId = 'labelPrinter' | 'touchComputer' | 'cashDrawer' | 'thermalPrinter' | 'wifiPrinter' | 'customerDisplay' | 'qrSmall' | 'qrMedium' | 'qrLarge' | 'waiterPhone' | 'waiterTablet';

// 按业主确认的产品价格生成方案，保留原有卡片结构。
function buildTiers(t: TFunction) {
  return [
    {
      id: 'restaurant' as TierId,
      name: t('pricingPage.tiers.restaurantName'),
      price: '€49.99',
      previousPrice: '€600 → €550',
      monthlyPrice: 49.99,
      period: t('pricingPage.tiers.perMonth'),
      desc: t('pricingPage.tiers.restaurantDesc'),
      features: t('pricingPage.tiers.restaurantFeatures', { returnObjects: true }) as unknown as string[],
      cta: t('pricingPage.tiers.viewOptions'),
      headerTone: 'amber',
    },
    {
      id: 'store' as TierId,
      name: t('pricingPage.tiers.storeName'),
      price: '€41.99',
      previousPrice: '€500',
      monthlyPrice: 41.99,
      period: t('pricingPage.tiers.perMonth'),
      desc: t('pricingPage.tiers.storeDesc'),
      features: t('pricingPage.tiers.storeFeatures', { returnObjects: true }) as unknown as string[],
      cta: t('pricingPage.tiers.viewOptions'),
      headerTone: 'light',
    },
    {
      id: 'warehouse' as TierId,
      name: t('pricingPage.tiers.warehouseName'),
      price: '€43.99',
      previousPrice: '€550',
      monthlyPrice: 43.99,
      period: t('pricingPage.tiers.perMonth'),
      desc: t('pricingPage.tiers.warehouseDesc'),
      features: t('pricingPage.tiers.warehouseFeatures', { returnObjects: true }) as unknown as string[],
      cta: t('pricingPage.tiers.viewOptions'),
      headerTone: 'light',
    },
    {
      id: 'erp' as TierId,
      name: t('pricingPage.tiers.erpName'),
      price: t('pricingPage.tiers.erpPrice'),
      previousPrice: undefined,
      monthlyPrice: null,
      period: t('pricingPage.tiers.perYear'),
      desc: t('pricingPage.tiers.erpDesc'),
      features: t('pricingPage.tiers.erpFeatures', { returnObjects: true }) as unknown as string[],
      cta: t('pricingPage.tiers.viewOptions'),
      headerTone: 'dark',
    },
  ];
}

function buildProducts(t: TFunction) {
  return [
    {
      id: 'restaurant' as ProductId,
      name: t('pricingPage.comparison.products.restaurant.name'),
      desc: t('pricingPage.comparison.products.restaurant.desc'),
      details: t('pricingPage.comparison.products.restaurant.details', { returnObjects: true }) as unknown as string[],
      plans: ['restaurant'] as TierId[],
    },
    {
      id: 'store' as ProductId,
      name: t('pricingPage.comparison.products.store.name'),
      desc: t('pricingPage.comparison.products.store.desc'),
      details: t('pricingPage.comparison.products.store.details', { returnObjects: true }) as unknown as string[],
      plans: ['store'] as TierId[],
    },
    {
      id: 'warehouse' as ProductId,
      name: t('pricingPage.comparison.products.warehouse.name'),
      desc: t('pricingPage.comparison.products.warehouse.desc'),
      details: t('pricingPage.comparison.products.warehouse.details', { returnObjects: true }) as unknown as string[],
      plans: ['warehouse'] as TierId[],
    },
    {
      id: 'erp' as ProductId,
      name: t('pricingPage.comparison.products.erp.name'),
      desc: t('pricingPage.comparison.products.erp.desc'),
      details: t('pricingPage.comparison.products.erp.details', { returnObjects: true }) as unknown as string[],
      plans: ['erp'] as TierId[],
    },
    {
      id: 'loyalty' as ProductId,
      name: t('pricingPage.comparison.products.loyalty.name'),
      desc: t('pricingPage.comparison.products.loyalty.desc'),
      details: t('pricingPage.comparison.products.loyalty.details', { returnObjects: true }) as unknown as string[],
      plans: ['restaurant', 'store', 'warehouse', 'erp'] as TierId[],
    },
  ];
}

// 配件价格均为演示价格，原价仅用于需要展示折扣的项目。
function buildHardware(t: TFunction) {
  return [
    { id: 'labelPrinter' as HardwareId, name: t('pricingPage.extras.labelPrinter'), desc: '', price: 180 },
    { id: 'touchComputer' as HardwareId, name: t('pricingPage.extras.touchComputer'), desc: t('pricingPage.extras.from'), price: 650 },
    { id: 'cashDrawer' as HardwareId, name: t('pricingPage.extras.cashDrawer'), desc: '', price: 70 },
    { id: 'thermalPrinter' as HardwareId, name: t('pricingPage.extras.thermalPrinter'), desc: '', price: 120 },
    { id: 'wifiPrinter' as HardwareId, name: t('pricingPage.extras.wifiPrinter'), desc: '', price: 160 },
    { id: 'customerDisplay' as HardwareId, name: t('pricingPage.extras.customerDisplay'), desc: t('pricingPage.extras.from'), price: 120 },
    { id: 'qrSmall' as HardwareId, name: t('pricingPage.extras.qrSmall'), desc: t('pricingPage.extras.qrOrdering'), price: 300, previousPrice: 500 },
    { id: 'qrMedium' as HardwareId, name: t('pricingPage.extras.qrMedium'), desc: t('pricingPage.extras.qrOrdering'), price: 400, previousPrice: 600 },
    { id: 'qrLarge' as HardwareId, name: t('pricingPage.extras.qrLarge'), desc: t('pricingPage.extras.qrOrdering'), price: 600, previousPrice: 900 },
    { id: 'waiterPhone' as HardwareId, name: t('pricingPage.extras.waiterPhone'), desc: t('pricingPage.extras.perDevice'), price: 150 },
    { id: 'waiterTablet' as HardwareId, name: t('pricingPage.extras.waiterTablet'), desc: t('pricingPage.extras.perDevice'), price: 160 },
  ];
}

export default function PricingPage() {
  const { t } = useTranslation();
  const tiers = buildTiers(t);
  const products = buildProducts(t);
  const hardware = buildHardware(t);
  const [selectedTier, setSelectedTier] = useState<TierId>('restaurant');
  const [selectedHardware, setSelectedHardware] = useState<HardwareId[]>([]);
  const [expandedProduct, setExpandedProduct] = useState<ProductId | null>('restaurant');
  const selectedTierData = tiers.find((tier) => tier.id === selectedTier) ?? tiers[0];
  const selectedHardwareData = hardware.filter((item) => selectedHardware.includes(item.id));
  const hardwareTotal = selectedHardwareData.reduce((total, item) => total + item.price, 0);
  // 月付方案首三个月仅计配件演示金额，ERP 年费不参与月付估算。
  const firstMonthTotal = selectedTierData.monthlyPrice === null
    ? null
    : hardwareTotal;
  const formatEuro = (amount: number) => `€${amount.toLocaleString('en-US')}`;

  const toggleHardware = (id: HardwareId) => {
    setSelectedHardware((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <div style={{ backgroundColor: '#1C1917' }}>
      <section className="relative overflow-hidden px-6 pb-20 pt-32" style={{ backgroundColor: '#1C1917' }}>
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ backgroundColor: '#F59E0B', opacity: 0.1 }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: '#F59E0B' }}>
            {t('pricingPage.hero.badge')}
          </p>
          <h1
            className="max-w-4xl font-black leading-[0.95]"
            style={{ color: '#F5F5F4', fontSize: 'clamp(48px, 8vw, 96px)', letterSpacing: '-0.055em' }}
            data-testid="text-pricing-headline"
          >
            {t('pricingPage.hero.headline1')}
            <br />
            <span style={{ color: '#F59E0B' }}>{t('pricingPage.hero.headline2')}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed" style={{ color: '#A8A29E' }}>
            {t('pricingPage.hero.sub')}
          </p>
          {/* 明确价格仅用于展示，避免构成购买要约。 */}
          <p className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed" style={{ color: '#F59E0B' }}>
            {t('pricingPage.demonstrationNotice')}
          </p>
          {/* 月付优惠及 IVA 说明在价格区顶部明确展示。 */}
          <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed" style={{ color: '#FCD34D' }}>
            {t('pricingPage.commercialNotes')}
          </p>
          <button
            type="button"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-all hover:bg-amber-400 hover:text-stone-950"
            style={{ borderColor: '#F59E0B', color: '#F59E0B' }}
            onClick={() => document.getElementById('plan-table')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="button-pricing-start"
          >
            {t('pricingPage.comparison.start')}
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section id="plan-table" className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[24px] bg-[#F5F5F4] p-3 shadow-2xl sm:p-6 lg:p-10">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: '#B45309' }}>
                {t('pricingPage.comparison.eyebrow')}
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-stone-950 sm:text-4xl">
                {t('pricingPage.comparison.headline')}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-stone-500">
              {t('pricingPage.comparison.desc')}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-stone-300">
            <table className="w-full min-w-[980px] border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="w-[25%] align-top bg-[#F5F5F4] p-6 text-2xl font-black text-stone-950">
                    {t('pricingPage.comparison.productsLabel')}
                  </th>
                  {tiers.map((tier) => {
                    const isSelected = selectedTier === tier.id;
                    const tone = tier.headerTone === 'light'
                      ? { backgroundColor: '#E7E5E4', color: '#1C1917' }
                      : tier.headerTone === 'amber'
                        ? { backgroundColor: '#F59E0B', color: '#0C0A09' }
                        : { backgroundColor: '#292524', color: '#F5F5F4' };
                    return (
                      <th
                        key={tier.id}
                        scope="col"
                        className={`align-top p-6 transition-all duration-300 ${isSelected ? 'ring-4 ring-inset ring-amber-300' : 'hover:brightness-105'}`}
                        style={tone}
                      >
                        <button
                          type="button"
                          className="block w-full text-left"
                          onClick={() => setSelectedTier(tier.id)}
                          aria-pressed={isSelected}
                          data-testid={`button-plan-${tier.id}`}
                        >
                          {isSelected && (
                            <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-stone-950/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wide">
                              <Check size={11} />
                              {t('pricingPage.comparison.selected')}
                            </span>
                          )}
                          <span className="block text-2xl font-black tracking-[-0.03em]">{tier.name}</span>
                          {/* 原价与现价并列显示，但不改变现有卡片版式。 */}
                          {tier.previousPrice && (
                            <span className="mt-3 block text-sm font-semibold opacity-70">
                              {t('pricingPage.tiers.alternativePrice', { price: tier.previousPrice })}
                            </span>
                          )}
                          <span className="mt-4 block text-4xl font-black tracking-[-0.05em]">
                            {tier.price}
                            {tier.period && <small className="ml-1 text-sm font-bold opacity-70">{tier.period}</small>}
                          </span>
                          <span className="mt-3 block min-h-12 text-sm font-medium leading-relaxed opacity-80">{tier.desc}</span>
                          <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-stone-950 transition-transform group-hover:scale-105">
                            {tier.cta}
                            <ArrowRight size={14} />
                          </span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const expanded = expandedProduct === product.id;
                  return (
                    <Fragment key={product.id}>
                      <tr key={product.id} className="border-t border-stone-300 bg-[#F5F5F4] transition-colors hover:bg-white">
                        <th scope="row" className="p-0 align-top">
                          <button
                            type="button"
                            className="flex w-full items-start gap-3 p-5 text-left"
                            onClick={() => setExpandedProduct(expanded ? null : product.id)}
                            aria-expanded={expanded}
                            data-testid={`button-product-${product.id}`}
                          >
                            <ChevronRight
                              size={19}
                              className="mt-0.5 shrink-0 text-amber-600 transition-transform duration-200"
                              style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
                            />
                            <span>
                              <span className="block text-lg font-bold text-stone-950">{product.name}</span>
                              <span className="mt-1 block max-w-xs text-sm font-normal leading-relaxed text-stone-500">{product.desc}</span>
                            </span>
                          </button>
                        </th>
                        {tiers.map((tier) => {
                          const included = product.plans.includes(tier.id);
                          return (
                            <td key={tier.id} className="border-l border-stone-300 p-5 align-middle text-center">
                              {included ? (
                                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-950">
                                  <Check size={16} className="text-amber-600" />
                                  {t('pricingPage.comparison.included')}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 text-sm text-stone-400">
                                  <Minus size={16} />
                                  {t('pricingPage.comparison.notIncluded')}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                      {expanded && (
                        <tr key={`${product.id}-details`} className="border-t border-stone-200 bg-white">
                          {/* 详情列数随产品方案数量自适应。 */}
                          <td colSpan={tiers.length + 1} className="px-8 py-6">
                            <div className="grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-start">
                              <div>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
                                  {t('pricingPage.comparison.detailsLabel')}
                                </p>
                                <p className="mt-2 text-lg font-bold text-stone-950">{product.name}</p>
                              </div>
                              <ul className="grid gap-3 sm:grid-cols-2">
                                {product.details.map((detail) => (
                                  <li key={detail} className="flex items-start gap-2 text-sm leading-relaxed text-stone-600">
                                    <Check size={15} className="mt-0.5 shrink-0 text-amber-600" />
                                    {detail}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-12 border-t border-stone-300 pt-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
                {t('pricingPage.comparison.hardwareEyebrow')}
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-stone-950">
                {t('pricingPage.comparison.hardwareHeadline')}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-500">
                {t('pricingPage.comparison.hardwareDesc')}
              </p>
            </div>

            <div className="mt-7 overflow-x-auto rounded-2xl border border-stone-300">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead className="bg-stone-200/70 text-xs font-bold uppercase tracking-wide text-stone-500">
                  <tr>
                    <th className="p-4">{t('pricingPage.comparison.hardwareProduct')}</th>
                    <th className="p-4">{t('pricingPage.comparison.hardwarePrice')}</th>
                    <th className="p-4">{t('pricingPage.comparison.hardwareType')}</th>
                    <th className="p-4 text-right">{t('pricingPage.comparison.hardwareAction')}</th>
                  </tr>
                </thead>
                <tbody>
                  {hardware.map((item) => {
                    const selected = selectedHardware.includes(item.id);
                    return (
                      <tr key={item.id} className="border-t border-stone-300 bg-[#F5F5F4] transition-colors hover:bg-white">
                        <td className="p-4">
                          <p className="font-bold text-stone-950">{item.name}</p>
                          <p className="mt-1 text-sm text-stone-500">{item.desc}</p>
                        </td>
                        <td className="p-4 font-black text-stone-950">
                          {/* 折扣配件保留原价删除线，当前价格沿用原有样式。 */}
                          {item.previousPrice && (
                            <span className="mr-2 text-sm font-medium text-stone-400 line-through">
                              {formatEuro(item.previousPrice)}
                            </span>
                          )}
                          {formatEuro(item.price)}
                        </td>
                        <td className="p-4 text-sm text-stone-500">{t('pricingPage.comparison.oneTime')}</td>
                        <td className="p-4 text-right">
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-bold transition-all hover:scale-[1.03]"
                            style={{
                              borderColor: selected ? '#B45309' : '#A8A29E',
                              backgroundColor: selected ? '#F59E0B' : 'transparent',
                              color: '#1C1917',
                            }}
                            onClick={() => toggleHardware(item.id)}
                            aria-pressed={selected}
                            data-testid={`button-hardware-${item.id}`}
                          >
                            {selected ? <Check size={14} /> : <Plus size={14} />}
                            {selected ? t('pricingPage.comparison.remove') : t('pricingPage.comparison.add')}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 rounded-2xl p-6 sm:p-8" style={{ backgroundColor: '#292524', color: '#F5F5F4' }} data-testid="panel-price-summary">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto_auto] lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: '#F59E0B' }}>
                  {t('pricingPage.comparison.summaryEyebrow')}
                </p>
                <h3 className="mt-2 text-2xl font-black">{t('pricingPage.comparison.summaryHeadline')}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: '#A8A29E' }}>
                  <strong style={{ color: '#F5F5F4' }}>{selectedTierData.name}</strong>
                  {' · '}
                  {selectedHardwareData.length > 0
                    ? selectedHardwareData.map((item) => item.name).join(', ')
                    : t('pricingPage.comparison.noneSelected')}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: '#78716C' }}>
                  {t('pricingPage.comparison.firstMonth')}
                </p>
                <p className="mt-2 text-4xl font-black tracking-[-0.05em]" style={{ color: '#F59E0B' }}>
                  {firstMonthTotal === null ? t('pricingPage.tiers.custom') : formatEuro(firstMonthTotal)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: '#78716C' }}>
                  {t('pricingPage.comparison.recurring')}
                </p>
                <p className="mt-2 text-xl font-bold">
                  {selectedTierData.monthlyPrice === null
                    ? t('pricingPage.tiers.custom')
                    : `${formatEuro(selectedTierData.monthlyPrice)} ${t('pricingPage.tiers.perMonth')}`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t px-6 py-20" style={{ borderColor: '#292524' }}>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest" style={{ color: '#F59E0B' }}>
            {t('pricingPage.includes.eyebrow')}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(t('pricingPage.includes.items', { returnObjects: true }) as string[]).map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg p-4 text-left" style={{ backgroundColor: '#292524' }}>
                <Zap size={14} style={{ color: '#F59E0B' }} />
                <span className="text-sm font-medium" style={{ color: '#A8A29E' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24" style={{ backgroundColor: '#F59E0B' }}>
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: '#92400E' }}>
            {t('pricingPage.cta.eyebrow')}
          </p>
          <h2 className="font-black leading-tight tracking-[-0.04em]" style={{ color: '#0C0A09', fontSize: 'clamp(32px, 6vw, 64px)' }}>
            {t('pricingPage.cta.headline1')}
            <br />
            {t('pricingPage.cta.headline2')}
          </h2>
          <p className="mx-auto mb-10 mt-4 max-w-xl text-base font-medium" style={{ color: '#92400E' }}>
            {t('pricingPage.cta.desc')}
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#plan-table"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-8 py-4 text-sm font-bold transition-all hover:scale-105"
              style={{ backgroundColor: '#0C0A09', color: '#F5F5F4' }}
              data-testid="button-pricing-cta-trial"
            >
              {t('pricingPage.cta.button')}
              <ArrowRight size={16} />
            </a>
            <Link
              href="/product"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 px-8 py-4 text-sm font-bold transition-colors"
              style={{ borderColor: '#92400E', color: '#92400E' }}
              data-testid="link-pricing-see-product"
            >
              {t('pricingPage.cta.seeProduct')}
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}