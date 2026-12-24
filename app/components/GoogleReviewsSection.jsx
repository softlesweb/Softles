import { Suspense } from "react";
import { loadWidget, ReviewsCarousel, ReviewsGrid, ReviewsList } from "@softles/reviews";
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

// The layout follows the widget's template in the hub. Masonry and wall use the
// grid; the badge and floating templates are not page sections, so they get it too.
const TEMPLATES = { carousel: ReviewsCarousel, list: ReviewsList };

async function Reviews() {
  const result = await loadWidget(WIDGET_ID);
  // No key yet, the hub is unreachable or there are no reviews: leave the section
  // out rather than show a heading over an empty space.
  if (!result.ok || result.data.reviews.length === 0) return null;
  const Template = TEMPLATES[result.data.widget?.template] ?? ReviewsGrid;

  return (
    <section id="reviews" className="w-full py-12 md:pt-20 md:pb-24 overflow-x-clip bg-page">
      <div className="service-page-container mx-auto w-full flex flex-col">
        <ReviewsIntro />
        {/* Which reviews, how many and in what order are set on the widget in the hub. */}
        <Template data={result.data} label="Google reviews of Softles" className="softles-reviews mt-10 md:mt-12" />
      </div>
    </section>
  );
}
