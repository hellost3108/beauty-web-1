'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSection } from '@/components/cms/SectionsProvider';
import { COMPANY, POLICY_LINKS } from '@/lib/company';

type BrandFooterProps = {
  compact?: boolean;
};

const BrandFooter = ({ compact = false }: BrandFooterProps) => {
  const brand = useSection('global.brand');
  const navigation = useSection('global.navigation');

  // Policy links are hardcoded (required for Bộ Công Thương) and merged with any
  // extra legal links from the CMS, deduplicated by href.
  const legalLinks = [...POLICY_LINKS, ...navigation.legalLinks].filter(
    (link, index, all) => all.findIndex((other) => other.href === link.href) === index,
  );

  return (
  <footer className={`mlg-footer${compact ? ' mlg-footer--compact' : ''}`}>
    <div className="mlg-footer__inner">
      <div className="mlg-footer__brand">
        <img src={brand.logo || '/assets/logo.png'} alt="Melalogy" />
        <p>{brand.footerTagline}</p>
      </div>

      <nav className="mlg-footer__nav" aria-label="Điều hướng Melalogy">
        {navigation.footerLinks.map((link, index) => (
          <Link key={`${link.href}-${index}`} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

    </div>

    <section className="mlg-footer__company" aria-label="Thông tin doanh nghiệp">
      <h2 className="mlg-footer__company-name">{COMPANY.legalName}</h2>
      <dl className="mlg-footer__company-grid">
        <div>
          <dt>Mã số thuế / GCN ĐKDN</dt>
          <dd>{COMPANY.taxCode}</dd>
        </div>
        <div>
          <dt>Nơi cấp</dt>
          <dd>{COMPANY.registration.issuedBy}</dd>
        </div>
        <div>
          <dt>Ngày đăng ký thay đổi</dt>
          <dd>{COMPANY.registration.issueNote}</dd>
        </div>
        <div className="mlg-footer__company-wide">
          <dt>
            <MapPin aria-hidden="true" /> Địa chỉ
          </dt>
          <dd>{COMPANY.address}</dd>
        </div>
        <div>
          <dt>
            <Phone aria-hidden="true" /> Điện thoại
          </dt>
          <dd>
            <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
          </dd>
        </div>
        <div>
          <dt>
            <Mail aria-hidden="true" /> Email
          </dt>
          <dd>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </dd>
        </div>
      </dl>
    </section>

    <div className="mlg-footer__legal">
      <p>{brand.copyright}</p>
      <nav aria-label="Thông tin pháp lý">
        {legalLinks.map((link, index) => (
          <Link key={`${link.href}-${index}`} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  </footer>
  );
};

export default BrandFooter;
