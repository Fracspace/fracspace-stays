"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { ApiError, api, goToPayment } from "@/lib/client";
import {
  ApiBooking,
  ApiCalendarDay,
  ApiPassCatalog,
  ApiPropertyDetail,
  ApiPropertySummary,
  ApiQuote,
  ApiUserPass,
  AuthUser,
  ModalId,
  SLIDES,
  ViewId,
  addDays,
  iso,
} from "@/data/stays";

interface StaysState {
  view: ViewId;
  hotelSlug: string;
  qHotel: string;
  slide: number;
  prevSlide: number;
  paused: boolean;
  guests: number;
  scrolled: boolean;
  menuOpen: boolean;

  properties: ApiPropertySummary[];
  propertiesLoading: boolean;
  propertiesError: string;
  passCatalog: ApiPassCatalog | null;

  propertyDetail: ApiPropertyDetail | null;
  propertyLoading: boolean;
  propertyError: string;

  roomId: string | null;
  checkIn: string;
  checkOut: string;
  calPick: "in" | "out";
  calMonth: string;
  calendarDays: Record<string, ApiCalendarDay>;
  calendarLoading: boolean;

  couponCode: string;
  usePass: boolean;
  selectedPassId: string | null;
  quote: ApiQuote | null;
  quoteLoading: boolean;
  bookErr: string;
  bookingBusy: boolean;

  modal: ModalId;
  authMode: "phone" | "email";
  authStep: "form" | "details" | "otp";
  authFor: "login" | "buy" | "book";
  name: string;
  email: string;
  phone: string;
  otp: string;
  sentTo: string;
  resendSeconds: number;
  err: string;
  authLoading: boolean;

  user: AuthUser | null;
  loggedIn: boolean;
  passNightsLeft: number;
  activePassesCount: number;

  buyPlanCode: string;
  buyBusy: boolean;

  bookingsTab: "upcoming" | "completed" | "cancelled";
  bookingCounts: { upcoming: number; completed: number; cancelled: number };
  bookings: ApiBooking[];
  bookingsLoading: boolean;
  myPasses: ApiUserPass[];

  msg: string;
  msgOk: boolean;
}

interface StaysContextValue extends StaysState {
  today: string;
  reduceMotion: boolean;
  setQHotel: (slug: string) => void;
  goSlide: (n: number) => void;
  togglePause: () => void;
  guestsDown: () => void;
  guestsUp: () => void;
  toggleMenu: () => void;
  closeMenu: () => void;
  clearMsg: () => void;
  openHotel: (slugOrId: string, roomId?: string | null) => void;
  goHome: () => void;
  goHotels: (closeMenuFirst?: boolean) => void;
  goPasses: (closeMenuFirst?: boolean) => void;
  goAccount: () => void;
  goLegal: (v: "terms" | "privacy" | "cancellation") => void;
  openLogin: () => void;
  closeModal: () => void;
  openCal: (which: "in" | "out") => void;
  setCalPick: (pick: "in" | "out") => void;
  setCalMonth: (m: string) => void;
  pickDay: (dayIso: string) => void;
  calClear: () => void;
  selectRoom: (roomId: string) => void;
  setCouponCode: (c: string) => void;
  setUsePass: (use: boolean, passId?: string | null) => void;
  book: () => Promise<void>;
  openBuyPass: (planCode: string) => void;
  buyPassNow: (planCode?: string) => Promise<void>;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
  setOtp: (v: string) => void;
  setAuthMode: (m: "phone" | "email") => void;
  setAuthStep: (step: "form" | "details" | "otp") => void;
  authNext: () => Promise<void>;
  resendOtp: () => Promise<void>;
  logout: () => Promise<void>;
  setBookingsTab: (tab: "upcoming" | "completed" | "cancelled") => void;
  refreshAccountData: (tab?: "upcoming" | "completed" | "cancelled") => Promise<void>;
  finishPayingBooking: (bookingId: string) => Promise<void>;
  cancelBooking: (bookingId: string, reason?: string) => Promise<void>;
  reviewBooking: (bookingId: string, rating: number, quote: string) => Promise<void>;
  getBookingDetail: (bookingId: string) => Promise<ApiBooking>;
}

const StaysContext = createContext<StaysContextValue | null>(null);

const firstOf = (isoStr: string) => isoStr.slice(0, 8) + "01";

export function StaysProvider({
  children,
  initialView = "home",
}: {
  children: React.ReactNode;
  initialView?: ViewId;
}) {
  const today = iso(new Date());

  const [state, setState] = useState<StaysState>({
    view: initialView,
    hotelSlug: "",
    qHotel: "",
    slide: 0,
    prevSlide: -1,
    paused: false,
    guests: 2,
    scrolled: false,
    menuOpen: false,

    properties: [],
    propertiesLoading: true,
    propertiesError: "",
    passCatalog: null,

    propertyDetail: null,
    propertyLoading: false,
    propertyError: "",

    roomId: null,
    checkIn: "",
    checkOut: "",
    calPick: "in",
    calMonth: "",
    calendarDays: {},
    calendarLoading: false,

    couponCode: "",
    usePass: false,
    selectedPassId: null,
    quote: null,
    quoteLoading: false,
    bookErr: "",
    bookingBusy: false,

    modal: null,
    authMode: "phone",
    authStep: "form",
    authFor: "login",
    name: "",
    email: "",
    phone: "",
    otp: "",
    sentTo: "",
    resendSeconds: 0,
    err: "",
    authLoading: false,

    user: null,
    loggedIn: false,
    passNightsLeft: 0,
    activePassesCount: 0,

    buyPlanCode: "escape",
    buyBusy: false,

    bookingsTab: "upcoming",
    bookingCounts: { upcoming: 0, completed: 0, cancelled: 0 },
    bookings: [],
    bookingsLoading: false,
    myPasses: [],

    msg: "",
    msgOk: true,
  });

  const [reduceMotion, setReduceMotion] = useState(false);
  const lastKeyRef = useRef<string>("");
  const holdKeyRef = useRef<string>("");
  const passKeyRef = useRef<string>("");
  const quoteSeqRef = useRef(0);

  const patch = useCallback((partial: Partial<StaysState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  const refreshMe = useCallback(async () => {
    try {
      const me = await api<{
        user: AuthUser;
        passNightsLeft?: number;
        activePasses?: number;
      } | null>("auth/me");
      if (me && me.user) {
        patch({
          loggedIn: true,
          user: me.user,
          passNightsLeft: me.passNightsLeft ?? 0,
          activePassesCount: me.activePasses ?? 0,
        });
      } else {
        patch({
          loggedIn: false,
          user: null,
          passNightsLeft: 0,
          activePassesCount: 0,
        });
      }
    } catch {
      patch({ loggedIn: false, user: null });
    }
  }, [patch]);

  // Initial load: auth session, properties list, and passes catalog
  useEffect(() => {
    refreshMe();

    api<{ properties: ApiPropertySummary[] }>("properties")
      .then((data) => {
        console.log("Initial properties API response:", data);
        const list = data.properties || [];
        patch({
          properties: list,
          qHotel: list[0]?.slug || "",
          propertiesLoading: false,
          propertiesError: "",
        });
      })
      .catch((e) => {
        patch({
          propertiesLoading: false,
          propertiesError:
            e instanceof ApiError
              ? e.message
              : "Could not load properties. Please refresh.",
        });
      });

    api<ApiPassCatalog>("passes")
      .then((data) => {
        patch({ passCatalog: data });
      })
      .catch(() => {
        // Passes may be disabled or unavailable on live
      });
  }, [refreshMe, patch]);

  // Resend OTP countdown timer
  useEffect(() => {
    if (state.resendSeconds <= 0) return;
    const t = setTimeout(() => {
      setState((prev) => ({
        ...prev,
        resendSeconds: Math.max(0, prev.resendSeconds - 1),
      }));
    }, 1000);
    return () => clearTimeout(t);
  }, [state.resendSeconds]);

  // Motion, scroll, and slideshow timer
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onMq);

    const onScroll = () => {
      const sc = window.scrollY > 40;
      setState((prev) =>
        prev.scrolled === sc ? prev : { ...prev, scrolled: sc }
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const timer = setInterval(() => {
      setState((prev) => {
        if (
          prev.paused ||
          mq.matches ||
          (prev.view !== "home" && prev.view !== "passes") ||
          prev.modal
        ) {
          return prev;
        }
        return {
          ...prev,
          prevSlide: prev.slide,
          slide: (prev.slide + 1) % SLIDES.length,
        };
      });
    }, 6000);

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        patch({ buyBusy: false, bookingBusy: false });
      }
    };
    window.addEventListener("pageshow", onPageShow);

    const onPopState = () => {
      if (window.location.pathname === "/passes") {
        patch({ view: "passes", modal: null, menuOpen: false, msg: "" });
      } else {
        patch({ view: "home", modal: null, menuOpen: false, msg: "" });
      }
    };
    window.addEventListener("popstate", onPopState);

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
      mq.removeEventListener("change", onMq);
    };
  }, [patch]);

  useEffect(() => {
    const key = `${state.view}|${state.hotelSlug}`;
    if (lastKeyRef.current && lastKeyRef.current !== key) {
      window.scrollTo(0, 0);
    }
    lastKeyRef.current = key;
  }, [state.view, state.hotelSlug]);

  // Reset idempotency key when stay inputs change
  useEffect(() => {
    holdKeyRef.current =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now());
  }, [
    state.hotelSlug,
    state.roomId,
    state.checkIn,
    state.checkOut,
    state.guests,
    state.usePass,
    state.selectedPassId,
    state.couponCode,
  ]);

  // Fetch property details (with dates if selected)
  const loadProperty = useCallback(
    async (slugOrId: string, checkIn?: string, checkOut?: string, preferredRoomId?: string | null) => {
      if (!slugOrId) return;
      patch({ propertyLoading: true, propertyError: "" });
      try {
        const qs =
          checkIn && checkOut && checkOut > checkIn
            ? `?checkIn=${encodeURIComponent(checkIn)}&checkOut=${encodeURIComponent(checkOut)}`
            : "";
        const data = await api<ApiPropertyDetail>(
          `properties/${encodeURIComponent(slugOrId)}${qs}`
        );
        console.log("Property details API response:", data);
        setState((prev) => {
          const validRoom =
            (preferredRoomId &&
              data.roomTypes.find((r) => r.id === preferredRoomId)?.id) ||
            (prev.roomId && data.roomTypes.find((r) => r.id === prev.roomId)?.id) ||
            data.roomTypes[0]?.id ||
            null;
          return {
            ...prev,
            propertyDetail: data,
            propertyLoading: false,
            propertyError: "",
            roomId: validRoom,
          };
        });
      } catch (e) {
        patch({
          propertyLoading: false,
          propertyError:
            e instanceof ApiError ? e.message : "Could not load stay details.",
        });
      }
    },
    [patch]
  );

  // Re-fetch property details with dates when checkIn & checkOut are picked on hotel view
  useEffect(() => {
    if (
      state.view === "hotel" &&
      state.hotelSlug &&
      state.checkIn &&
      state.checkOut &&
      state.checkOut > state.checkIn
    ) {
      loadProperty(state.hotelSlug, state.checkIn, state.checkOut);
    }
  }, [state.view, state.hotelSlug, state.checkIn, state.checkOut, loadProperty]);

  // Fetch calendar availability when calendar modal is open on hotel view
  useEffect(() => {
    if (state.view !== "hotel" || state.modal !== "cal") return;
    const propId = state.propertyDetail?.id || state.hotelSlug;
    if (!propId) return;

    const startMonth = state.calMonth || firstOf(state.checkIn || today);
    const from = startMonth < today ? today : startMonth;
    const dEnd = new Date(startMonth + "T00:00:00");
    dEnd.setMonth(dEnd.getMonth() + 2);
    dEnd.setDate(0);
    let to = iso(dEnd);
    if (to <= from) to = addDays(from, 30);

    const params = new URLSearchParams({ from, to });
    if (state.roomId) params.set("roomTypeId", state.roomId);

    patch({ calendarLoading: true });
    api<{ days: ApiCalendarDay[] }>(
      `properties/${encodeURIComponent(propId)}/calendar?${params.toString()}`
    )
      .then((data) => {
        const map: Record<string, ApiCalendarDay> = {};
        for (const d of data.days || []) {
          map[d.date] = d;
        }
        patch({ calendarDays: map, calendarLoading: false });
      })
      .catch(() => {
        patch({ calendarLoading: false });
      });
  }, [
    state.view,
    state.modal,
    state.calMonth,
    state.propertyDetail?.id,
    state.hotelSlug,
    state.roomId,
    state.checkIn,
    today,
    patch,
  ]);

  // Debounced quote call (300ms)
  useEffect(() => {
    if (
      state.view !== "hotel" ||
      !state.propertyDetail?.id ||
      !state.roomId ||
      !state.checkIn ||
      !state.checkOut ||
      state.checkOut <= state.checkIn
    ) {
      patch({ quote: null, quoteLoading: false });
      return;
    }

    const seq = ++quoteSeqRef.current;
    patch({ quoteLoading: true, bookErr: "" });

    const t = setTimeout(() => {
      const body: Record<string, unknown> = {
        propertyId: state.propertyDetail!.id,
        roomTypeId: state.roomId,
        checkIn: state.checkIn,
        checkOut: state.checkOut,
        rooms: 1,
        adults: state.guests,
        children: 0,
      };
      if (state.couponCode.trim() && !state.usePass) {
        body.couponCode = state.couponCode.trim();
      }
      if (state.usePass) {
        if (state.selectedPassId) body.passId = state.selectedPassId;
        else body.usePass = true;
      }

      api<ApiQuote>("quote", body)
        .then((q) => {
          if (seq !== quoteSeqRef.current) return;
          patch({ quote: q, quoteLoading: false, bookErr: "" });
        })
        .catch((e) => {
          if (seq !== quoteSeqRef.current) return;
          patch({
            quote: null,
            quoteLoading: false,
            bookErr:
              e instanceof ApiError ? e.message : "Could not fetch price.",
          });
        });
    }, 300);

    return () => clearTimeout(t);
  }, [
    state.view,
    state.propertyDetail?.id,
    state.roomId,
    state.checkIn,
    state.checkOut,
    state.guests,
    state.couponCode,
    state.usePass,
    state.selectedPassId,
    state.loggedIn,
    patch,
  ]);

  const refreshAccountData = useCallback(
    async (tabOverride?: "upcoming" | "completed" | "cancelled") => {
      const tab = tabOverride || state.bookingsTab;
      patch({ bookingsLoading: true });
      try {
        const [bkData, passData] = await Promise.all([
          api<{
            counts: { upcoming: number; completed: number; cancelled: number };
            bookings: ApiBooking[];
          }>(`bookings?tab=${tab}`),
          api<{ passes: ApiUserPass[]; nightsLeft: number }>("passes/mine").catch(
            () => ({ passes: [], nightsLeft: 0 })
          ),
        ]);
        patch({
          bookings: bkData.bookings || [],
          bookingCounts: bkData.counts || {
            upcoming: 0,
            completed: 0,
            cancelled: 0,
          },
          myPasses: passData.passes || [],
          passNightsLeft: passData.nightsLeft ?? 0,
          bookingsLoading: false,
        });
      } catch {
        patch({ bookingsLoading: false });
      }
    },
    [state.bookingsTab, patch]
  );

  const syncPath = useCallback((target: "/" | "/passes") => {
    if (typeof window !== "undefined" && window.location.pathname !== target) {
      window.history.pushState(null, "", target);
    }
  }, []);

  const openHotel = useCallback(
    (slugOrId: string, roomId?: string | null) => {
      syncPath("/");
      patch({
        view: "hotel",
        hotelSlug: slugOrId,
        roomId: roomId || null,
        bookErr: "",
        usePass: false,
        selectedPassId: null,
        quote: null,
        modal: null,
        menuOpen: false,
        msg: "",
        propertyDetail: null,
      });
      loadProperty(slugOrId, state.checkIn, state.checkOut, roomId);
    },
    [patch, loadProperty, state.checkIn, state.checkOut, syncPath]
  );

  const goHome = useCallback(() => {
    syncPath("/");
    patch({ view: "home", modal: null, menuOpen: false, msg: "" });
  }, [patch, syncPath]);

  const goHotels = useCallback(
    (closeMenuFirst = false) => {
      syncPath("/");
      patch({
        view: "home",
        modal: null,
        menuOpen: closeMenuFirst ? false : state.menuOpen,
        msg: "",
      });
      setTimeout(() => {
        const el = document.getElementById("properties");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    },
    [patch, state.menuOpen, syncPath]
  );

  const goPasses = useCallback(
    (closeMenuFirst = false) => {
      syncPath("/passes");
      patch({
        view: "passes",
        modal: null,
        menuOpen: closeMenuFirst ? false : state.menuOpen,
        msg: "",
      });
    },
    [patch, state.menuOpen, syncPath]
  );

  const goAccount = useCallback(() => {
    syncPath("/");
    patch({ view: "account", modal: null, menuOpen: false });
    refreshAccountData();
  }, [patch, refreshAccountData, syncPath]);

  const goLegal = useCallback(
    (v: "terms" | "privacy" | "cancellation") => {
      syncPath("/");
      patch({ view: v, modal: null, menuOpen: false, msg: "" });
    },
    [patch, syncPath]
  );

  const openLogin = useCallback(() => {
    patch({
      modal: "auth",
      authMode: "phone",
      authStep: "form",
      authFor: "login",
      err: "",
      otp: "",
    });
  }, [patch]);

  const closeModal = useCallback(() => {
    patch({ modal: null, err: "" });
  }, [patch]);

  const openCal = useCallback(
    (which: "in" | "out") => {
      setState((prev) => ({
        ...prev,
        modal: "cal",
        calPick: which === "out" && prev.checkIn ? "out" : "in",
        calMonth: firstOf(
          (which === "out" && prev.checkOut) || prev.checkIn || today
        ),
      }));
    },
    [today]
  );

  const pickDay = useCallback((dayIso: string) => {
    setState((prev) => {
      if (prev.calPick === "in" || !prev.checkIn || dayIso <= prev.checkIn) {
        return {
          ...prev,
          checkIn: dayIso,
          checkOut: "",
          calPick: "out",
          bookErr: "",
        };
      }
      return {
        ...prev,
        checkOut: dayIso,
        calPick: "in",
        bookErr: "",
        modal: null,
      };
    });
  }, []);

  const performHoldAndPay = useCallback(async (userOverride?: AuthUser) => {
    if (!state.propertyDetail || !state.roomId || !state.checkIn || !state.checkOut) {
      return;
    }
    const activeUser = userOverride ?? (state.loggedIn ? state.user : null);
    if (!activeUser) {
      patch({
        modal: "auth",
        authMode: "phone",
        authStep: "form",
        authFor: "book",
        err: "",
        otp: "",
      });
      return;
    }

    patch({ bookingBusy: true, bookErr: "" });
    try {
      const holdBody: Record<string, unknown> = {
        propertyId: state.propertyDetail.id,
        roomTypeId: state.roomId,
        checkIn: state.checkIn,
        checkOut: state.checkOut,
        rooms: 1,
        adults: state.guests,
        children: 0,
        guest: {
          name: activeUser.name,
          email: activeUser.email,
          phone: activeUser.phoneNumber.replace(/^\+91/, ""),
        },
        idempotencyKey: holdKeyRef.current,
      };
      if (state.couponCode.trim() && !state.usePass) {
        holdBody.couponCode = state.couponCode.trim();
      }
      if (state.usePass) {
        if (state.selectedPassId) holdBody.passId = state.selectedPassId;
        else holdBody.usePass = true;
      }

      const { booking } = await api<{ booking: ApiBooking }>("holds", holdBody);
      const payAnswer = await api<{
        requiresPayment: boolean;
        payment: {
          web: { action: string; method: string; fields: Record<string, string> };
        } | null;
      }>(`bookings/${booking.bookingId}/pay`, {});

      const nav = goToPayment(payAnswer);
      if (nav === "done") {
        patch({
          bookingBusy: false,
          view: "account",
          bookingsTab: "upcoming",
          msg: `Booking confirmed (${booking.referenceCode || booking.bookingId}).`,
          msgOk: true,
        });
        refreshMe();
        refreshAccountData("upcoming");
      }
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        patch({
          bookingBusy: false,
          loggedIn: false,
          user: null,
          modal: "auth",
          authMode: "phone",
          authStep: "form",
          authFor: "book",
          err: "",
          otp: "",
        });
        return;
      }
      if (e instanceof ApiError && e.status === 409) {
        loadProperty(state.hotelSlug, state.checkIn, state.checkOut);
      }
      patch({
        bookingBusy: false,
        bookErr:
          e instanceof ApiError
            ? e.message
            : "Could not reserve this room. Please try again.",
      });
    }
  }, [state, patch, refreshMe, refreshAccountData, loadProperty]);

  const book = useCallback(async () => {
    if (!state.checkIn) return patch({ bookErr: "Pick a check-in date." });
    if (!state.checkOut) return patch({ bookErr: "Pick a check-out date." });
    if (state.checkOut <= state.checkIn)
      return patch({ bookErr: "Check-out must be after check-in." });
    if (!state.roomId) return patch({ bookErr: "Select a room type." });
    if (state.quote?.soldOut)
      return patch({ bookErr: "Sold out for these dates." });
    if (state.usePass && state.quote?.pass && !state.quote.pass.applied) {
      return patch({
        bookErr:
          state.quote.pass.reason || "Your pass cannot be used for this stay.",
      });
    }
    await performHoldAndPay();
  }, [state, patch, performHoldAndPay]);

  const buyPassNow = useCallback(
    async (planCodeOverride?: string, skipAuthCheck = false) => {
      const planCode = planCodeOverride || state.buyPlanCode;
      if (!skipAuthCheck && !state.loggedIn) {
        patch({
          buyPlanCode: planCode,
          modal: "auth",
          authMode: "phone",
          authStep: "form",
          authFor: "buy",
          err: "",
          otp: "",
        });
        return;
      }

      if (!passKeyRef.current) {
        passKeyRef.current =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now());
      }

      patch({ buyBusy: true, buyPlanCode: planCode, err: "" });
      try {
        const answer = await api<{
          pass: ApiUserPass;
          requiresPayment: boolean;
          payment: {
            web: { action: string; method: string; fields: Record<string, string> };
          } | null;
        }>("passes/purchases", {
          planCode,
          idempotencyKey: passKeyRef.current,
        });

        const nav = goToPayment(answer);
        if (nav === "done") {
          passKeyRef.current = "";
          patch({
            buyBusy: false,
            modal: null,
            view: "account",
            msg: `Your ${answer.pass.name} is active.`,
            msgOk: true,
          });
          refreshMe();
          refreshAccountData();
        }
      } catch (e) {
        patch({
          buyBusy: false,
          modal: null,
          msg:
            e instanceof ApiError
              ? e.message
              : "Could not start pass purchase.",
          msgOk: false,
        });
      }
    },
    [state.buyPlanCode, state.loggedIn, patch, refreshMe, refreshAccountData]
  );

  const openBuyPass = useCallback(
    (planCode: string) => {
      passKeyRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now());
      patch({ buyPlanCode: planCode, err: "" });
      buyPassNow(planCode);
    },
    [patch, buyPassNow]
  );

  const sendOtpRequest = useCallback(
    async (withDetails: boolean) => {
      const payload: Record<string, string> = {};
      if (state.authMode === "email") {
        payload.email = state.email.trim();
      } else {
        payload.phoneNumber = state.phone.trim();
        if (withDetails) {
          payload.name = state.name.trim();
          payload.email = state.email.trim();
        }
      }

      patch({ authLoading: true, err: "" });
      try {
        const r = await api<{
          isNewUser: boolean;
          otpSent: boolean;
          sentTo?: string;
          resendAfterSeconds?: number;
        }>("auth/send-otp", payload);

        if (!r.otpSent) {
          patch({ authLoading: false, authStep: "details", err: "" });
          return;
        }
        patch({
          authLoading: false,
          authStep: "otp",
          otp: "",
          sentTo: r.sentTo || state.phone || state.email,
          resendSeconds: r.resendAfterSeconds ?? 30,
          err: "",
        });
      } catch (e) {
        if (
          e instanceof ApiError &&
          e.status === 429 &&
          typeof e.errors?.retryAfterSeconds === "number"
        ) {
          patch({ resendSeconds: e.errors.retryAfterSeconds });
        }
        patch({
          authLoading: false,
          err:
            e instanceof ApiError
              ? e.message
              : "Could not send code. Please try again.",
        });
      }
    },
    [state.authMode, state.email, state.phone, state.name, patch]
  );

  const authNext = useCallback(async () => {
    if (state.authLoading) return;
    const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    const validPhone = (p: string) => /^[6-9]\d{9}$/.test(p);

    if (state.authStep === "form") {
      if (state.authMode === "phone") {
        if (!validPhone(state.phone))
          return patch({ err: "Enter a 10-digit Indian mobile number." });
      } else {
        if (!validEmail(state.email.trim()))
          return patch({ err: "Enter a valid email address." });
      }
      await sendOtpRequest(false);
      return;
    }

    if (state.authStep === "details") {
      if (!validPhone(state.phone))
        return patch({ err: "Enter a 10-digit Indian mobile number." });
      if (!state.name.trim()) return patch({ err: "Enter your name." });
      if (!validEmail(state.email.trim()))
        return patch({ err: "Enter a valid email address." });
      await sendOtpRequest(true);
      return;
    }

    if (!state.otp.trim()) {
      return patch({ err: "Enter the 6-digit code." });
    }

    patch({ authLoading: true, err: "" });
    try {
      const verifyBody =
        state.authMode === "email"
          ? { email: state.email.trim(), otp: state.otp.trim() }
          : { phoneNumber: state.phone.trim(), otp: state.otp.trim() };

      const data = await api<{ user: AuthUser }>("auth/verify-otp", verifyBody);

      patch({
        authLoading: false,
        loggedIn: true,
        user: data.user,
        otp: "",
        err: "",
        modal: null,
      });

      refreshMe();

      if (state.authFor === "buy") {
        buyPassNow(state.buyPlanCode, true);
        return;
      }
      if (state.authFor === "book") {
        performHoldAndPay(data.user);
        return;
      }
      patch({ view: "account" });
      refreshAccountData();
    } catch (e) {
      patch({
        authLoading: false,
        err:
          e instanceof ApiError
            ? (e.errors?.otp as string) || e.message
            : "That code is not right.",
      });
    }
  }, [
    state,
    patch,
    sendOtpRequest,
    refreshMe,
    buyPassNow,
    performHoldAndPay,
    refreshAccountData,
  ]);

  const resendOtp = useCallback(async () => {
    if (state.resendSeconds > 0 || state.authLoading) return;
    await sendOtpRequest(Boolean(state.name.trim() && state.email.trim()));
  }, [
    state.resendSeconds,
    state.authLoading,
    state.name,
    state.email,
    sendOtpRequest,
  ]);

  const logout = useCallback(async () => {
    await api("auth/logout", {}).catch(() => {});
    patch({
      loggedIn: false,
      user: null,
      passNightsLeft: 0,
      activePassesCount: 0,
      bookings: [],
      myPasses: [],
      view: "home",
      msg: "",
    });
  }, [patch]);

  const finishPayingBooking = useCallback(
    async (bookingId: string) => {
      try {
        const answer = await api<{
          requiresPayment: boolean;
          payment: {
            web: { action: string; method: string; fields: Record<string, string> };
          } | null;
        }>(`bookings/${encodeURIComponent(bookingId)}/pay`, {});
        const nav = goToPayment(answer);
        if (nav === "done") {
          patch({ msg: "Booking confirmed.", msgOk: true });
          refreshAccountData();
        }
      } catch (e) {
        patch({
          msg: e instanceof ApiError ? e.message : "Could not start payment.",
          msgOk: false,
        });
      }
    },
    [patch, refreshAccountData]
  );

  const getBookingDetail = useCallback(async (bookingId: string) => {
    const res = await api<{ booking?: ApiBooking } | ApiBooking>(
      `bookings/${encodeURIComponent(bookingId)}`
    );
    return (res as { booking?: ApiBooking }).booking || (res as ApiBooking);
  }, []);

  const cancelBooking = useCallback(
    async (bookingId: string, reason?: string) => {
      try {
        await api(`bookings/${encodeURIComponent(bookingId)}/cancel`, {
          reason: reason || "Change of plans",
        });
        patch({
          msg: "Booking cancelled.",
          msgOk: true,
        });
        refreshMe();
        refreshAccountData();
      } catch (e) {
        patch({
          msg: e instanceof ApiError ? e.message : "Could not cancel booking.",
          msgOk: false,
        });
      }
    },
    [patch, refreshMe, refreshAccountData]
  );

  const reviewBooking = useCallback(
    async (bookingId: string, rating: number, quote: string) => {
      try {
        const res = await api<{ reviewId: string }>(
          `bookings/${encodeURIComponent(bookingId)}/review`,
          { rating, quote }
        );
        if (res) {
          patch({
            msg: "Thanks! Your review will appear once approved.",
            msgOk: true,
          });
          refreshAccountData();
        }
      } catch (e) {
        patch({
          msg: e instanceof ApiError ? e.message : "Could not submit review.",
          msgOk: false,
        });
      }
    },
    [patch, refreshAccountData]
  );

  const value: StaysContextValue = {
    ...state,
    today,
    reduceMotion,
    setQHotel: (qHotel) => patch({ qHotel }),
    goSlide: (n) =>
      setState((prev) =>
        n === prev.slide ? prev : { ...prev, prevSlide: prev.slide, slide: n }
      ),
    togglePause: () =>
      setState((prev) => ({ ...prev, paused: !prev.paused })),
    guestsDown: () =>
      setState((prev) => ({ ...prev, guests: Math.max(1, prev.guests - 1) })),
    guestsUp: () =>
      setState((prev) => ({ ...prev, guests: Math.min(8, prev.guests + 1) })),
    toggleMenu: () =>
      setState((prev) => ({ ...prev, menuOpen: !prev.menuOpen })),
    closeMenu: () => patch({ menuOpen: false }),
    clearMsg: () => patch({ msg: "" }),
    openHotel,
    goHome,
    goHotels,
    goPasses,
    goAccount,
    goLegal,
    openLogin,
    closeModal,
    openCal,
    setCalPick: (calPick) => patch({ calPick }),
    setCalMonth: (calMonth) => patch({ calMonth }),
    pickDay,
    calClear: () => patch({ checkIn: "", checkOut: "", calPick: "in", quote: null }),
    selectRoom: (roomId) => patch({ roomId, bookErr: "" }),
    setCouponCode: (couponCode) => patch({ couponCode, bookErr: "" }),
    setUsePass: (usePass, passId = null) =>
      patch({ usePass, selectedPassId: passId, bookErr: "" }),
    book,
    openBuyPass,
    buyPassNow,
    setName: (name) => patch({ name }),
    setEmail: (email) => patch({ email }),
    setPhone: (phone) => patch({ phone: phone.replace(/\D/g, "").slice(0, 10) }),
    setOtp: (otp) => patch({ otp: otp.replace(/\D/g, "").slice(0, 6), err: "" }),
    setAuthMode: (authMode) =>
      patch({ authMode, authStep: "form", err: "", otp: "" }),
    setAuthStep: (authStep) =>
      patch({
        authStep,
        ...(authStep === "details" ? { authMode: "phone" } : {}),
        err: "",
        otp: "",
      }),
    authNext,
    resendOtp,
    logout,
    setBookingsTab: (bookingsTab) => {
      patch({ bookingsTab });
      refreshAccountData(bookingsTab);
    },
    refreshAccountData,
    finishPayingBooking,
    cancelBooking,
    reviewBooking,
    getBookingDetail,
  };

  return (
    <StaysContext.Provider value={value}>{children}</StaysContext.Provider>
  );
}

export function useStays() {
  const ctx = useContext(StaysContext);
  if (!ctx) throw new Error("useStays must be used inside StaysProvider");
  return ctx;
}
