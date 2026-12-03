import { useTranslation } from 'react-i18next';

// 限制可用文档类型，确保每个路由都有对应的完整翻译内容。
type LegalDocument = 'privacy' | 'terms' | 'cookies';

// 定义法律章节的统一结构，便于三种语言复用同一版式。
type LegalSection = {
  heading: string;
  paragraphs: string[];
};

// 定义页面参数，避免接受任意或未实现的文档名称。
type LegalDocumentPageProps = {
  document: LegalDocument;
};

// 渲染真实法律草案及其版本、身份和联系方式。
export default function LegalDocumentPage({ document }: LegalDocumentPageProps) {
  // 获取当前语言的完整法律文本。
  const { t } = useTranslation();
  // 读取当前文档的章节数组。
  const sections = t(`legal.${document}.sections`, {
    returnObjects: true,
  }) as LegalSection[];

  // 使用语义化标题、章节和链接保证键盘及读屏可访问性。
  return (
    <article className="bg-[#F5F5F4] px-6 pb-24 pt-32 text-stone-800">
      <div className="mx-auto max-w-3xl">
        <header className="border-b border-stone-300 pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">
            {/* 仅隐私政策因托管细节待审而保留草案提示。 */}
            {document === 'privacy' ? t('legal.draftNotice') : t('legal.documentLabel')}
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-stone-950 sm:text-5xl">
            {t(`legal.${document}.title`)}
          </h1>
          <p className="mt-5 text-sm font-semibold text-stone-600">
            {t('legal.version')}
          </p>
          <p className="mt-6 leading-7 text-stone-700">
            {t(`legal.${document}.introduction`)}
          </p>
        </header>

        <section aria-labelledby="legal-owner" className="border-b border-stone-300 py-8">
          <h2 id="legal-owner" className="text-2xl font-bold text-stone-950">
            {t('legal.owner.heading')}
          </h2>
          <p className="mt-4 leading-7">{t('legal.owner.identity')}</p>
          <address className="mt-4 not-italic leading-7 text-stone-700">
            <p>{t('legal.owner.address')}</p>
            <p>{t('legal.owner.nipc')}</p>
            <p>{t('legal.owner.cae')}</p>
            <p>
              <a className="font-semibold text-amber-800 underline" href="mailto:support@leooo.pt">
                support@leooo.pt
              </a>
            </p>
            <p>
              <a className="font-semibold text-amber-800 underline" href="tel:+351920365411">
                +351 920 365 411
              </a>
            </p>
          </address>
        </section>

        {sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`legal-section-${index}`} className="border-b border-stone-300 py-8 last:border-b-0">
            <h2 id={`legal-section-${index}`} className="text-2xl font-bold text-stone-950">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-7 text-stone-700">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {/* 消费争议信息仅在网站使用条款中展示，并链接到官方页面。 */}
        {document === 'terms' && (
          <section aria-labelledby="consumer-ral" className="py-8">
            <h2 id="consumer-ral" className="text-2xl font-bold text-stone-950">
              {t('legal.consumer.heading')}
            </h2>
            <p className="mt-4 leading-7 text-stone-700">{t('legal.consumer.ral')}</p>
            <p className="mt-4 leading-7 text-stone-700">{t('legal.consumer.cniacc')}</p>
            <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-stone-700">
              <li>
                <a className="font-semibold text-amber-800 underline" href="https://www.consumidor.gov.pt/ral-mapa-e-lista-de-entidades" target="_blank" rel="noreferrer">
                  {t('legal.consumer.ralLink')}
                </a>
              </li>
              <li>
                <a className="font-semibold text-amber-800 underline" href="https://www.cniacc.pt/pt" target="_blank" rel="noreferrer">
                  {t('legal.consumer.cniaccLink')}
                </a>
              </li>
              <li>
                <a className="font-semibold text-amber-800 underline" href="https://www.cniacc.pt/en/territorial-scope" target="_blank" rel="noreferrer">
                  {t('legal.consumer.scopeLink')}
                </a>
              </li>
            </ul>
            <p className="mt-5 leading-7 text-stone-700">{t('legal.consumer.complaintsBook')}</p>
            <a className="mt-3 inline-block font-semibold text-amber-800 underline" href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noreferrer">
              {t('legal.consumer.complaintsBookLink')}
            </a>
          </section>
        )}
      </div>
    </article>
  );
}
