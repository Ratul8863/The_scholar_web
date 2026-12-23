import { Container } from "@/shared/ui/layout";
import { CardSkeleton } from "@/shared/ui/states";

export default function Loading() {
  return (
    <Container className="min-h-dvh py-12" aria-busy="true">
      <p className="sr-only" role="status">
        Loading scholarships
      </p>
      {Array.from({ length: 4 }, (_, index) => (
        <CardSkeleton key={index} />
      ))}
    </Container>
  );
}
