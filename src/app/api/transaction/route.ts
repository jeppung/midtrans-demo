import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  if (!process.env.SERVER_KEY || !process.env.NEXT_PUBLIC_CLIENT_ID || !body) {
    return NextResponse.json(
      { message: "Missing server key or client key or body" },
      { status: 400 }
    );
  }

  try {
    const base64ServerKey = Buffer.from(process.env.SERVER_KEY + ":").toString(
      "base64"
    );
    const res = await axios.post(
      "https://app.sandbox.midtrans.com/snap/v1/transactions",
      body,
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Basic ${base64ServerKey}`,
        },
      }
    );
    return NextResponse.json({ data: res.data }, { status: 200 });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ message: e.message }, { status: 500 });
    }
    return NextResponse.json({ message: "Unknown error" }, { status: 500 });
  }
}
