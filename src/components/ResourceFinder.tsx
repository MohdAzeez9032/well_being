import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Filter,
  HeartPulse,
  Info,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import { HealthcareResource, ResourceCategory, VerificationStatus } from '../types';
import { healthcareResources } from '../data/resourcesData';
import { useLanguage } from '../context/LanguageContext';

export const ResourceFinder: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'All'>('All');
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<VerificationStatus | 'All'>('All');

  // Distinct countries/regions in the dataset
  const availableCountries = useMemo(() => {
    const list = Array.from(new Set(healthcareResources.map((r) => r.country)));
    return ['All', ...list];
  }, []);

  // Filtered resources
  const filteredResources = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return healthcareResources.filter((res) => {
      // Category filter
      if (selectedCategory !== 'All' && res.category !== selectedCategory) {
        return false;
      }

      // Country/Location filter
      if (selectedCountry !== 'All' && res.country !== selectedCountry) {
        return false;
      }

      // Verification status filter
      if (selectedStatus !== 'All' && res.verificationStatus !== selectedStatus) {
        return false;
      }

      // Search query (matches name, city, region, address, services, facility type)
      if (query) {
        const matchesName = res.name.toLowerCase().includes(query);
        const matchesCity = res.city.toLowerCase().includes(query);
        const matchesRegion = res.region.toLowerCase().includes(query);
        const matchesType = res.facilityType.toLowerCase().includes(query);
        const matchesServices = res.services.some((s) => s.toLowerCase().includes(query));
        const matchesPhone = res.phone.toLowerCase().includes(query);

        if (!matchesName && !matchesCity && !matchesRegion && !matchesType && !matchesServices && !matchesPhone) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedCountry, selectedStatus]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCountry('All');
    setSelectedStatus('All');
  };

  const verifiedCount = filteredResources.filter((r) => r.verificationStatus === 'verified').length;
  const reviewDueCount = filteredResources.filter((r) => r.verificationStatus === 'review_due').length;

  return (
    <div className="finder-container" aria-label={t.resourceFinder.title}>
      {/* Header */}
      <div className="finder-header">
        <div>
          <div className="title-with-badge">
            <h1>{t.resourceFinder.title}</h1>
            <span className="audit-badge verified">
              <ShieldCheck size={14} /> {t.resourceFinder.govtDirectoryBadge}
            </span>
          </div>
          <p className="finder-subtitle">{t.resourceFinder.subtitle}</p>
        </div>
      </div>

      {/* Mandatory Medical Safety Disclaimer */}
      <div className="medical-endorsement-disclaimer" role="alert">
        <ShieldAlert size={20} className="disclaimer-icon" />
        <div className="disclaimer-content">
          <strong>{t.resourceFinder.disclaimerTitle}</strong>
          <p>{t.resourceFinder.disclaimerBody}</p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="finder-controls-card">
        <div className="search-input-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder={t.resourceFinder.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search healthcare facilities"
            className="finder-search-input"
          />
          {searchQuery && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search input"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="filters-row">
          {/* Category Filter */}
          <div className="filter-item">
            <label htmlFor="category-filter">{t.resourceFinder.filterServiceFocus}</label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as ResourceCategory | 'All')}
            >
              <option value="All">{t.resourceFinder.allCategories}</option>
              <option value="TB">{t.resourceFinder.categoryTb}</option>
              <option value="Cancer">{t.resourceFinder.categoryCancer}</option>
              <option value="Integrated">{t.resourceFinder.categoryIntegrated}</option>
            </select>
          </div>

          {/* Location/Country Filter */}
          <div className="filter-item">
            <label htmlFor="country-filter">{t.resourceFinder.filterRegion}</label>
            <select
              id="country-filter"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              {availableCountries.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? t.resourceFinder.allLocations : c}
                </option>
              ))}
            </select>
          </div>

          {/* Verification Status Filter */}
          <div className="filter-item">
            <label htmlFor="status-filter">{t.resourceFinder.filterStatus}</label>
            <select
              id="status-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as VerificationStatus | 'All')}
            >
              <option value="All">{t.resourceFinder.allStatuses}</option>
              <option value="verified">{t.resourceFinder.statusVerified}</option>
              <option value="review_due">{t.resourceFinder.statusReviewDue}</option>
            </select>
          </div>

          {(searchQuery || selectedCategory !== 'All' || selectedCountry !== 'All' || selectedStatus !== 'All') && (
            <button className="clear-all-filters-btn" onClick={handleClearFilters}>
              {t.resourceFinder.resetFilters}
            </button>
          )}
        </div>
      </div>

      {/* Results Header Count */}
      <div className="results-summary-row">
        <span className="results-count">
          {t.resourceFinder.showingResults(filteredResources.length)}
        </span>
        <div className="status-legend">
          <span className="legend-item">
            <span className="status-dot verified" /> {t.resourceFinder.verifiedActiveCount(verifiedCount)}
          </span>
          {reviewDueCount > 0 && (
            <span className="legend-item">
              <span className="status-dot review-due" /> {t.resourceFinder.reviewDueCount(reviewDueCount)}
            </span>
          )}
        </div>
      </div>

      {/* Facilities Grid */}
      {filteredResources.length > 0 ? (
        <div className="resources-grid">
          {filteredResources.map((res) => {
            const isVerified = res.verificationStatus === 'verified';
            return (
              <div
                key={res.id}
                className={`resource-card ${isVerified ? 'verified-card' : 'review-due-card'}`}
              >
                <div className="card-top-row">
                  <span className={`category-pill ${res.category.toLowerCase()}`}>
                    {res.category === 'TB'
                      ? (language === 'hi' ? 'टीबी सेवा' : language === 'te' ? 'క్షయ (టీబీ) సేవ' : 'Tuberculosis Service')
                      : res.category === 'Cancer'
                      ? (language === 'hi' ? 'कैंसर स्क्रीनिंग' : language === 'te' ? 'క్యాన్సర్ స్క్రీనింగ్' : 'Cancer Screening')
                      : (language === 'hi' ? 'एकीकृत सुविधा' : language === 'te' ? 'సమగ్ర సౌకర్యం' : 'Integrated Facility')}
                  </span>

                  {isVerified ? (
                    <span className="verification-badge verified">
                      <CheckCircle2 size={13} /> {t.resourceFinder.badgeVerifiedListing}
                    </span>
                  ) : (
                    <span className="verification-badge review-due">
                      <Clock size={13} /> {t.resourceFinder.badgeReviewDue}
                    </span>
                  )}
                </div>

                <h3 className="facility-name">{res.name}</h3>
                <span className="facility-type">{res.facilityType}</span>

                <div className="facility-details">
                  <div className="detail-row">
                    <MapPin size={15} className="detail-icon" />
                    <span>
                      {res.address}, <strong>{res.city}</strong>, {res.region}, {res.country}
                    </span>
                  </div>

                  <div className="detail-row">
                    <Phone size={15} className="detail-icon" />
                    <span className="phone-text">
                      <strong>{t.resourceFinder.contactLabel}</strong> {res.phone}
                    </span>
                  </div>

                  {res.website && (
                    <div className="detail-row">
                      <ExternalLink size={15} className="detail-icon" />
                      <a
                        href={res.website}
                        target="_blank"
                        rel="noreferrer"
                        className="website-link"
                      >
                        {t.resourceFinder.officialPortal}
                      </a>
                    </div>
                  )}
                </div>

                {/* Available Public Health Services */}
                <div className="services-section">
                  <span className="services-title">{t.resourceFinder.servicesLabel}</span>
                  <div className="service-tags">
                    {res.services.map((svc, i) => (
                      <span key={i} className="service-tag">
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verification Metadata Footer */}
                <div className="card-audit-footer">
                  <div className="audit-source">
                    <span className="source-label">{t.resourceFinder.authoritySource}</span>
                    <a
                      href={res.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="source-link"
                    >
                      {res.source}
                    </a>
                  </div>
                  <div className="audit-date">
                    <Calendar size={12} /> {t.resourceFinder.lastVerified} {res.lastVerified}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty Search & Filter State */
        <div className="empty-results-box" role="status">
          <Building2 size={44} className="text-slate-300 mb-2" />
          <h3>{t.resourceFinder.emptyTitle}</h3>
          <p>{t.resourceFinder.emptyDesc(searchQuery)}</p>
          <div className="empty-suggestions">
            <span>{t.resourceFinder.emptySuggestionsTitle}</span>
            <ul>
              {t.resourceFinder.emptySuggestions.map((sug, sIdx) => (
                <li key={sIdx}>{sug}</li>
              ))}
            </ul>
          </div>
          <button className="clear-filters-btn" onClick={handleClearFilters}>
            {t.resourceFinder.clearAndShowAll}
          </button>
        </div>
      )}
    </div>
  );
};
