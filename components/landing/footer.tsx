import { Suspense } from "react";
import { FooterScene } from "@/components/landing/footer-scene";
import { VisitorCounterSkeleton } from "@/components/skeletons/visitor-counter-skeleton";

export function Footer() {
  return (
    <FooterScene>
      <Suspense fallback={<VisitorCounterSkeleton />}>
      </Suspense>
    </FooterScene>
  );
}
