import { describe, expect, it } from "vitest";
import {
  activeTrips,
  contact,
  destinationContent,
  publishedReviews,
  reviews,
  trips,
} from "@/lib/travel-content";
describe("Al Naseem verified business information", () => {
  it("uses the supplied Bahrain WhatsApp booking number", () =>
    expect(contact.whatsapp).toBe("https://wa.me/97338718880"));
  it("uses the supplied office telephone", () => expect(contact.phone).toBe("tel:+97317470003"));
  it("uses the supplied Instagram account", () =>
    expect(contact.instagram).toBe("https://www.instagram.com/alnaseem_travel/"));
  it("does not publish unconfirmed TikTok, address or hours", () => {
    expect(contact.tiktok).toBeNull();
    expect(contact.address).toBeNull();
    expect(contact.hours).toBeNull();
  });
  it("does not imply that destination inspiration is bookable", () => {
    expect(destinationContent.map((d) => d.id)).toEqual(["egypt", "iran", "iraq"]);
    expect(destinationContent.every((d) => d.available === false)).toBe(true);
    expect(activeTrips(trips)).toEqual([]);
  });
  it("hides unapproved sample testimonials", () => {
    expect(
      publishedReviews([
        {
          id: "sample",
          name: "Sample",
          rating: 5,
          review: { ar: "sample", en: "sample" },
          approved: false,
        },
      ]),
    ).toEqual([]);
    expect(publishedReviews(reviews)).toEqual([]);
  });
});
