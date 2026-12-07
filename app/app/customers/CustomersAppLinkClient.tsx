"use client";

import React, { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight, Camera, ClipboardList, ShieldCheck, UserPlus, Users } from "lucide-react";

const APP_STORE_URL = "https://apps.apple.com/in/app/obizee/id6739462943";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.obizeee";

type Platform = "android" | "ios" | "other";

/** Which store to put first. Read after hydration so the static HTML stays identical for every visitor. */
function detectPlatform(userAgent: string): Platform {
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  return "other";
}

const PASTE_EXAMPLE = ["Ayushi 98765 43210 ₹4,500", "Ravi Delhi 98100 12345", "Meena 91234 56789 4.5k"];

function StoreBadge({ store, highlighted }: { store: "ios" | "android"; highlighted: boolean }) {
  const isIos = store === "ios";
  return (
    <a
      href={isIos ? APP_STORE_URL : PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-content-cta={isIos ? "appstore" : "playstore"}
      className={`inline-flex min-h-[52px] w-full items-center gap-3 rounded-xl bg-gray-900 px-4 py-2 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto ${
        highlighted ? "ring-2 ring-orange-500 ring-offset-2 ring-offset-orange-50" : ""
      }`}
    >
      <img
        src={isIos ? "https://cdn.simpleicons.org/apple/ffffff" : "https://cdn.simpleicons.org/googleplay/ffffff"}
        alt=""
        aria-hidden="true"
        className="h-6 w-6 object-contain"
        width={24}
        height={24}
      />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[11px] font-medium uppercase tracking-wide text-gray-300">
          {isIos ? "Download on the" : "Get it on"}
        </span>
        <span className="text-lg font-semibold">{isIos ? "App Store" : "Google Play"}</span>
      </span>
    </a>
  );
}

function PathStep({ icon: Icon, label }: { icon: typeof Users; label: string }) {
  return (
    <span className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 font-semibold text-gray-900">
      <Icon className="h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
      <span className="min-w-0 break-words">{label}</span>
    </span>
  );
}

export default function CustomersAppLinkClient() {
  const [platform, setPlatform] = useState<Platform>("other");
  useEffect(() => setPlatform(detectPlatform(navigator.userAgent)), []);
  const badges: Array<"ios" | "android"> = platform === "ios" ? ["ios", "android"] : ["android", "ios"];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main>
        <section className="bg-orange-50 py-12 sm:py-16" aria-labelledby="customers-heading">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-700">Your customer list</p>
            <h1 id="customers-heading" className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
              Your old customers are your <span className="text-orange-600">next orders</span>.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-gray-700">
              Your next order is already in your phone. Put those customers in oBizee and send them your shop.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {badges.map(store => (
                <StoreBadge key={store} store={store} highlighted={platform === store} />
              ))}
            </div>

            <div className="mt-8 rounded-2xl border-t-4 border-orange-500 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-base text-gray-700">You&apos;ll find it in the oBizee app:</p>
              <p className="mt-3 flex flex-wrap items-center gap-2 text-base sm:text-lg">
                <PathStep icon={Users} label="Customers" />
                <ArrowRight className="h-5 w-5 shrink-0 text-orange-600" aria-label="then" />
                <PathStep icon={UserPlus} label="Add customers you already have" />
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16" aria-labelledby="how-heading">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 id="how-heading" className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Two ways in. <span className="text-orange-600">Both take minutes.</span>
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 transition-shadow duration-200 hover:shadow-md">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-100">
                  <ClipboardList className="h-5 w-5 text-orange-700" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-lg font-semibold text-gray-900">Paste a list</h3>
                <p className="mt-1 text-gray-700">One customer per line. Name, mobile, and an amount if you know it.</p>
                <ul className="mt-3 space-y-1.5" aria-label="Example lines">
                  {PASTE_EXAMPLE.map(line => (
                    <li key={line} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 font-mono text-sm text-gray-800">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 transition-shadow duration-200 hover:shadow-md">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-100">
                  <Camera className="h-5 w-5 text-orange-700" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-lg font-semibold text-gray-900">Or photograph your register</h3>
                <p className="mt-1 text-gray-700">Pick up to 10 photos or screenshots at once.</p>
                <ul className="mt-3 space-y-2 text-gray-800">
                  <li className="flex gap-2"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />Handwriting it isn&apos;t sure of is marked for you to check.</li>
                  <li className="flex gap-2"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />Photos are read and thrown away, never stored.</li>
                  <li className="flex gap-2"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />A WhatsApp chat list shows names, not numbers.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-900 py-10 sm:py-12" aria-labelledby="safe-heading">
          <div className="mx-auto flex max-w-3xl gap-4 px-4 sm:px-6">
            <ShieldCheck className="mt-1 h-7 w-7 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <h2 id="safe-heading" className="text-xl font-semibold text-white">Your list stays yours.</h2>
              <p className="mt-2 text-gray-300">
                oBizee never messages your customers on its own. Every message goes out from your own WhatsApp, when you tap.
                Importing and sending your store link cost nothing.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
