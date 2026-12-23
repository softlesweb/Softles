import { Suspense } from "react";
import { loadWidget, ReviewsGrid } from "@softles/reviews";
import ReviewsIntro from "./_components/ReviewsIntro";

// The widget set up in the Softles Reviews hub. Its ID is public; the API key
// (SOFTLES_REVIEWS_KEY) stays on the server.
const WIDGET_ID = process.env.SOFTLES_REVIEWS_WIDGET_ID || "w_IXkWtCopSOQL";

// Google reviews, loaded on the server and cached ('use cache' inside the package);
// the hub's webhook (app/api/reviews/revalidate) refreshes them when they change.
export default function GoogleReviewsSection() {
  return (
    <Suspense fallback={null}>
      <Reviews />
    </Suspense>
  );
}

async function Reviews() {
  const result = await loadWidget(WIDGET_ID);
  // No key yet, the hub is unreachable or there are no reviews: leave the section
  // out rather than show a heading over an empty space.
  if (!result.ok || result.data.reviews.length === 0) return null;

  return (
    <section id="reviews" className="w-full py-12 md:pt-20 md:pb-24 overflow-x-clip bg-page">
      <div className="service-page-container mx-auto w-full flex flex-col">
        <ReviewsIntro />
        <ReviewsGrid data={result.data} limit={6} label="Google reviews of Softles" className="softles-reviews mt-10 md:mt-12" />
      </div>
    </section>
  );
}
