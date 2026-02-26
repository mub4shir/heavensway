import { NextRequest, NextResponse } from "next/server";

/**
 * Heavensway Demo API
 * Returns dynamic mock experiences per destination.
 */

const mockDatabase = {
  Gulmarg: [
    {
      id: "g1",
      destination: "Gulmarg",
      title: "Gulmarg Winter Luxury Escape",
      priceUsd: "1240.00",
      nights: 3,
      href: "/destinations/gulmarg-winter-escape",
    },
    {
      id: "g2",
      destination: "Gulmarg",
      title: "Snowboard & Alpine Adventure",
      priceUsd: "980.00",
      nights: 2,
      href: "/destinations/gulmarg-alpine",
    },
  ],
  Srinagar: [
    {
      id: "s1",
      destination: "Srinagar",
      title: "Dal Lake Private Houseboat Retreat",
      priceUsd: "890.00",
      nights: 2,
      href: "/destinations/dal-lake-retreat",
    },
  ],
  Sonamarg: [
    {
      id: "so1",
      destination: "Sonamarg",
      title: "Sonamarg Glacier Expedition",
      priceUsd: "1560.00",
      nights: 4,
      href: "/destinations/sonamarg-expedition",
    },
  ],
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    if (!city) {
      return NextResponse.json(
        { error: "City parameter is required" },
        { status: 400 },
      );
    }

    const offers = mockDatabase[city as keyof typeof mockDatabase] || [];

    return NextResponse.json(offers);
  } catch (error) {
    console.error("Heavensway API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
