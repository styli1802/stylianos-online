/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { AboutPage } from './pages/AboutPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import type { PageRoute } from './types/portfolio';

function parseHashRoute(): { route: PageRoute; caseStudyId: string } {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash === 'about') {
    return { route: 'about', caseStudyId: 'suricata' };
  }
  if (hash === 'contact') {
    return { route: 'contact', caseStudyId: 'suricata' };
  }
  if (hash === 'case-studies') {
    return { route: 'case-studies', caseStudyId: 'suricata' };
  }
  if (hash.startsWith('case-study/')) {
    return {
      route: 'case-study',
      caseStudyId: hash.slice('case-study/'.length) || 'suricata',
    };
  }
  return { route: 'home', caseStudyId: 'suricata' };
}

export default function App() {
  const [navState, setNavState] = useState<{
    route: PageRoute;
    caseStudyId: string;
  }>(() => parseHashRoute());

  useEffect(() => {
    const handleHashChange = () => {
      setNavState(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((route: PageRoute, caseStudyId = 'suricata') => {
    setNavState({ route, caseStudyId });
    const targetHash =
      route === 'home'
        ? '#/'
        : route === 'case-study'
        ? `#/case-study/${caseStudyId}`
        : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#f3efea] text-[#1a1a1a]">
      <TopNav activeRoute={navState.route} onNavigate={navigate} />

      {navState.route === 'home' && <HomePage onNavigate={navigate} />}
      {navState.route === 'about' && <AboutPage onNavigate={navigate} />}
      {navState.route === 'contact' && <ContactPage onNavigate={navigate} />}
      {navState.route === 'case-studies' && (
        <CaseStudiesPage onNavigate={navigate} />
      )}
      {navState.route === 'case-study' && (
        <CaseStudyPage
          caseStudyId={navState.caseStudyId}
          onNavigate={navigate}
        />
      )}
    </div>
  );
}
