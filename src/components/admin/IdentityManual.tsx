import BrandFoundations from './BrandFoundations';

export default function IdentityManual({ publicView = false }: { publicView?: boolean }) {
  return <BrandFoundations kind="identity" publicView={publicView} />;
}
