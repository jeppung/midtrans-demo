"use client";

import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import axios from "axios";

export default function Home() {
  useEffect(() => {
    const midtransScriptUrl = "https://app.sandbox.midtrans.com/snap/snap.js";
    let scriptTag = document.createElement("script");
    scriptTag.src = midtransScriptUrl;

    const midTransClientKey = process.env.NEXT_PUBLIC_CLIENT_ID;
    scriptTag.setAttribute("data-client-key", midTransClientKey!);

    document.body.appendChild(scriptTag);

    return () => {
      document.body.removeChild(scriptTag);
    };
  }, []);

  const onClickHandler = async () => {
    const res = await axios.post("/api/transaction", {
      transaction_details: {
        order_id: crypto.randomUUID(),
        gross_amount: 10000,
      },
    });
    const token = res.data.data.token;
    window.snap.pay(token);
  };

  return (
    <div className="min-w-screen min-h-screen flex justify-center items-center">
      <div className="flex flex-col justify-center items-center">
        <p>Midtrans Demo</p>
        <div className="mt-2">
          <Button
            onClick={onClickHandler}
            variant={"outline"}
            className="cursor-pointer"
          >
            Click Here
          </Button>
        </div>
      </div>
    </div>
  );
}
