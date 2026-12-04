"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Star,
  Send,
  UserRound,
  CalendarDays,
  Loader2,
  MessageSquare,
} from "lucide-react";

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // FETCH REVIEWS
  // =========================

  const fetchReviews = async () => {
    try {
      const res = await fetch(
        `/api/reviews/${productId}`,
        {
          cache: "no-store",
        }
      );

      const data = await res.json();

      if (data.success) {
        setReviews(data.reviews || []);
      }
    } catch (error) {
      console.log("Reviews Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CHECK USER
  // =========================

  const checkUser = async () => {
    try {
      const res = await fetch(
        "/api/auth/me",
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      if (!res.ok) {
        setUser(null);
        return;
      }

      const data = await res.json();

      if (data.success && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.log("User Auth Error:", error);
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
    checkUser();
  }, [productId]);

  // =========================
  // SUBMIT REVIEW
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("Please login to write a review.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a review.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const res = await fetch(
        "/api/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            productId,
            rating,
            comment,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.message || "Failed to add review"
        );
        return;
      }

      setComment("");
      setRating(5);

      await fetchReviews();
    } catch (error) {
      console.log("Submit Review Error:", error);
      setError("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // =========================
  // RATING
  // =========================

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce(
            (total, review) =>
              total + Number(review.rating),
            0
          ) / totalReviews
        ).toFixed(1)
      : "0.0";

  const roundedAverage = Math.round(
    Number(averageRating)
  );

  // =========================
  // STAR COMPONENT
  // =========================

  const Stars = ({ value, size = 16 }) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={
              star <= value
                ? "currentColor"
                : "none"
            }
            className={
              star <= value
                ? "text-yellow-500"
                : "text-gray-300"
            }
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-12 md:py-16">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">

        <div>

          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-gray-400 font-medium">
            OVERLAYS / CUSTOMER FEEDBACK
          </p>

          <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
            Customer Reviews
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Real experiences from our customers.
          </p>

        </div>

        {/* RATING SUMMARY */}

        {!loading && totalReviews > 0 && (
          <div
            className="
              flex
              items-center
              gap-4
              bg-gray-50
              rounded-2xl
              px-5
              py-4
              w-fit
            "
          >

            <div className="text-center">

              <p className="text-3xl font-black leading-none">
                {averageRating}
              </p>

              <Stars
                value={roundedAverage}
                size={14}
              />

            </div>

            <div className="border-l border-gray-200 pl-4">

              <p className="text-sm font-semibold">
                {totalReviews}{" "}
                {totalReviews === 1
                  ? "Review"
                  : "Reviews"}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Customer feedback
              </p>

            </div>

          </div>
        )}

      </div>


      {/* =========================
          WRITE REVIEW
      ========================= */}

      {authLoading ? (

        <div className="border border-gray-100 rounded-2xl p-6 mb-10">

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Loader2
              size={16}
              className="animate-spin"
            />
            Checking login...
          </div>

        </div>

      ) : !user ? (

        <div
          className="
            bg-gray-50
            rounded-2xl
            p-6
            sm:p-8
            mb-10
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-5
          "
        >

          <div className="flex items-start gap-4">

            <div
              className="
                w-11
                h-11
                rounded-full
                bg-white
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <MessageSquare size={19} />
            </div>

            <div>

              <h3 className="font-semibold">
                Share your experience
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Login to write a review for this product.
              </p>

            </div>

          </div>

          <Link
            href="/login"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              bg-black
              text-white
              px-6
              py-3
              rounded-full
              text-sm
              font-semibold
              hover:bg-gray-800
              transition
              shrink-0
            "
          >
            Login to Review
          </Link>

        </div>

      ) : (

        <div
          className="
            bg-gray-50
            rounded-2xl
            p-6
            sm:p-8
            mb-10
          "
        >

          <div className="flex items-center gap-3 mb-6">

            <div
              className="
                w-10
                h-10
                rounded-full
                bg-black
                text-white
                flex
                items-center
                justify-center
              "
            >
              <UserRound size={18} />
            </div>

            <div>

              <h3 className="font-semibold">
                Write a Review
              </h3>

              <p className="text-xs text-gray-500 mt-0.5">
                Share your experience with this product
              </p>

            </div>

          </div>


          <form onSubmit={handleSubmit}>

            {/* RATING */}

            <div className="mb-6">

              <p className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-3">
                Your Rating
              </p>

              <div className="flex items-center gap-1">

                {[1, 2, 3, 4, 5].map((star) => (

                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="
                      p-1
                      transition
                      hover:scale-110
                    "
                  >
                    <Star
                      size={24}
                      fill={
                        star <= rating
                          ? "currentColor"
                          : "none"
                      }
                      className={
                        star <= rating
                          ? "text-yellow-500"
                          : "text-gray-300"
                      }
                    />
                  </button>

                ))}

              </div>

              <p className="text-xs text-gray-400 mt-2">
                {rating} out of 5
              </p>

            </div>


            {/* COMMENT */}

            <textarea
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
              placeholder="Tell us what you think about this product..."
              rows={4}
              className="
                w-full
                bg-white
                border
                border-gray-200
                rounded-xl
                p-4
                text-sm
                outline-none
                resize-none
                focus:border-black
                transition
              "
            />


            {/* ERROR */}

            {error && (
              <p className="text-red-500 text-xs mt-3">
                {error}
              </p>
            )}


            {/* SUBMIT */}

            <button
              type="submit"
              disabled={submitting}
              className="
                mt-4
                inline-flex
                items-center
                justify-center
                gap-2
                bg-black
                text-white
                px-7
                py-3.5
                rounded-full
                text-sm
                font-semibold
                hover:bg-gray-800
                active:scale-[0.98]
                transition
                disabled:opacity-50
              "
            >

              {submitting ? (
                <>
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Submit Review
                </>
              )}

            </button>

          </form>

        </div>

      )}


      {/* =========================
          REVIEWS LIST
      ========================= */}

      {loading ? (

        <div className="flex items-center justify-center py-12 text-sm text-gray-500">

          <Loader2
            size={18}
            className="animate-spin mr-2"
          />

          Loading reviews...

        </div>

      ) : reviews.length === 0 ? (

        <div
          className="
            border
            border-gray-100
            rounded-2xl
            p-10
            text-center
          "
        >

          <div
            className="
              w-14
              h-14
              mx-auto
              rounded-full
              bg-gray-100
              flex
              items-center
              justify-center
            "
          >
            <MessageSquare size={22} />
          </div>

          <h3 className="mt-5 font-semibold">
            No reviews yet
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Be the first to share your experience.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {reviews.map((review) => (

            <article
              key={review._id}
              className="
                border
                border-gray-100
                rounded-2xl
                p-5
                sm:p-6
                hover:border-gray-200
                hover:shadow-sm
                transition
              "
            >

              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-gray-100
                      flex
                      items-center
                      justify-center
                      shrink-0
                    "
                  >
                    <UserRound
                      size={18}
                      className="text-gray-500"
                    />
                  </div>

                  <div>

                    <h3 className="text-sm font-semibold">
                      {review.user?.name || "Customer"}
                    </h3>

                    <Stars
                      value={review.rating}
                      size={13}
                    />

                  </div>

                </div>


                <div className="flex items-center gap-1 text-[11px] text-gray-400 shrink-0">

                  <CalendarDays size={12} />

                  {new Date(
                    review.createdAt
                  ).toLocaleDateString("en-IN")}

                </div>

              </div>


              <p className="text-sm text-gray-600 leading-6 mt-5 pl-0 sm:pl-[52px]">
                {review.comment}
              </p>

            </article>

          ))}

        </div>

      )}

    </section>
  );
}