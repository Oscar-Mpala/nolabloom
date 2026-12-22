import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicePillars from './components/ServicePillars';
import DarkShowcase from './components/DarkShowcase';
import QuoteBuilder, {
  type QuoteBuilderSelection,
} from './components/QuoteBuilder';
import Lookbook from './components/Lookbook';
import ProcessAndReviews from './components/ProcessAndReviews';
import FaqSection from './components/FaqSection';
import FinalCtaFooter from './components/FinalCtaFooter';
import PackageDrawer from './components/PackageDrawer';
import {
  PACKAGES,
  type PillarId,
  type StudioPackage,
} from './data/studioData';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPillarId, setDrawerPillarId] = useState<PillarId | null>(null);
  const [drawerPackageId, setDrawerPackageId] = useState<string | null>(null);
  const [builderSelection, setBuilderSelection] =
    useState<QuoteBuilderSelection | null>(null);

  const handleOpenPillarDrawer = (pillarId: PillarId) => {
    const firstPkg = PACKAGES.find((p) => p.pillarId === pillarId);
    setDrawerPillarId(pillarId);
    setDrawerPackageId(firstPkg?.id ?? null);
    setDrawerOpen(true);
  };

  const handleOpenPackageDrawer = (packageId: string) => {
    const pkg = PACKAGES.find((p) => p.id === packageId);
    setDrawerPillarId(pkg?.pillarId ?? null);
    setDrawerPackageId(packageId);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const scrollToQuoteBuilder = (pillarId: PillarId, packageId: string) => {
    setBuilderSelection((prev) => ({
      pillarId,
      packageId,
      mode: 'package',
      revision: (prev?.revision ?? 0) + 1,
    }));

    const target = document.getElementById('quote-builder');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLoadIntoBuilder = (pkg: StudioPackage) => {
    setDrawerOpen(false);
    scrollToQuoteBuilder(pkg.pillarId, pkg.id);
  };

  const handleSelectHeroPackage = (pillarId: PillarId, packageId: string) => {
    scrollToQuoteBuilder(pillarId, packageId);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F4] text-[#1B1417]">
      <Navbar />

      <main>
        <Hero onSelectHeroPackage={handleSelectHeroPackage} />
        <ServicePillars onOpenPillarDrawer={handleOpenPillarDrawer} />
        <DarkShowcase onInspectPackage={handleOpenPackageDrawer} />
        <QuoteBuilder externalSelection={builderSelection} />
        <Lookbook onSelectLookbookPackage={handleOpenPackageDrawer} />
        <ProcessAndReviews />
        <FaqSection />
      </main>

      <FinalCtaFooter />

      <PackageDrawer
        isOpen={drawerOpen}
        selectedPackageId={drawerPackageId}
        filterPillarId={drawerPillarId}
        onSelectPackage={(pkgId) => setDrawerPackageId(pkgId)}
        onClose={handleCloseDrawer}
        onLoadIntoBuilder={handleLoadIntoBuilder}
      />
    </div>
  );
}
