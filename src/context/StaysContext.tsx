"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import {
  HotelId,
  PassId,
  ViewId,
  ModalId,
  Booking,
  Account,
  ActivePass,
  PropertyDetail,
  HOTELS,
  PASSES,
  SLIDES,
  inr,
  iso,
  nice,
  addDays,
  addMonths,
  isRoomBusy,
} from "@/data/stays";

interface StaysState {
  view: ViewId;
  hotelId: HotelId;
  qHotel: HotelId;
  slide: number;
  prevSlide: number;
  paused: boolean;
  guests: number;
  scrolled: boolean;
  menuOpen: boolean;
  roomId: string | null;
  checkIn: string;
  checkOut: string;
  calPick: "in" | "out";
  calMonth: string;
  method: "pay" | "pass";
  bookErr: string;
  modal: ModalId;
  authMode: "signup" | "login";
  authStep: "form" | "otp";
  authFor: "login" | "buy" | "book";
  buyStep: "combo" | "pay";
  passId: PassId;
  comboIdx: number;
  name: string;
  email: string;
  phone: string;
  loginVal: string;
  otp: string;
  err: string;
  account: Account | null;
  loggedIn: boolean;
  pass: ActivePass | null;
  bookings: Booking[];
  msg: string;
  msgOk: boolean;
  propertyDetail: PropertyDetail | null;
}

interface StaysContextValue extends StaysState {
  today: string;
  reduceMotion: boolean;
  setQHotel: (h: HotelId) => void;
  goSlide: (n: number) => void;
  togglePause: () => void;
  guestsDown: () => void;
  guestsUp: () => void;
  toggleMenu: () => void;
  closeMenu: () => void;
  clearMsg: () => void;
  openHotel: (id: HotelId, roomId?: string | null) => void;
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
  setMethod: (m: "pay" | "pass") => void;
  pickPassMethod: () => void;
  book: () => void;
  payRoom: () => void;
  openBuyPass: (passId: PassId) => void;
  setComboIdx: (idx: number) => void;
  buyContinue: () => void;
  buyBack: () => void;
  payPass: () => void;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
  setLoginVal: (v: string) => void;
  setOtp: (v: string) => void;
  authSwitch: () => void;
  authNext: () => void;
  logout: () => void;
  cancelBooking: (b: Booking) => void;
  passLeft: (cat: "any" | null) => number;
  getFreeUnits: (hotelId: HotelId, roomId: string) => string[];
}

const StaysContext = createContext<StaysContextValue | null>(null);

const firstOf = (isoStr: string) => isoStr.slice(0, 8) + "01";

export function StaysProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StaysState>({
    view: "home",
    hotelId: "munnar",
    qHotel: "goa",
    slide: 0,
    prevSlide: -1,
    paused: false,
    guests: 2,
    scrolled: false,
    menuOpen: false,
    roomId: null,
    checkIn: "",
    checkOut: "",
    calPick: "in",
    calMonth: "",
    method: "pay",
    bookErr: "",
    modal: null,
    authMode: "signup",
    authStep: "form",
    authFor: "login",
    buyStep: "combo",
    passId: "escape",
    comboIdx: 0,
    name: "",
    email: "",
    phone: "",
    loginVal: "",
    otp: "",
    err: "",
    account: null,
    loggedIn: false,
    pass: null,
    bookings: [],
    msg: "",
    msgOk: true,
    propertyDetail: null,
  });

  const [reduceMotion, setReduceMotion] = useState(false);
  const lastKeyRef = useRef<string>("");

  const patch = useCallback((partial: Partial<StaysState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  useEffect(() => {
    fetch("https://apitest.fracspace.com/api/v1/stays/properties", {
      headers: {
        "x-api-key": "Fracspace@2024",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Stays properties API response:", data);
      })
      .catch((err) => {
        console.error("Stays properties API error:", err);
      });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onMq);

    const onScroll = () => {
      const sc = window.scrollY > 40;
      setState((prev) => (prev.scrolled === sc ? prev : { ...prev, scrolled: sc }));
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

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  useEffect(() => {
    const key = `${state.view}|${state.hotelId}`;
    if (lastKeyRef.current && lastKeyRef.current !== key) {
      window.scrollTo(0, 0);
    }
    lastKeyRef.current = key;
  }, [state.view, state.hotelId]);

  const today = iso(new Date());

  const passLeft = useCallback(
    (cat: "any" | null) => {
      if (!state.loggedIn || !state.pass || !cat) return 0;
      return state.pass.left[cat] || 0;
    },
    [state.loggedIn, state.pass]
  );

  const openHotel = useCallback(
    (id: HotelId, roomId?: string | null) => {
      patch({
        view: "hotel",
        hotelId: id,
        roomId: roomId || null,
        bookErr: "",
        method: "pay",
        modal: null,
        menuOpen: false,
        msg: "",
        propertyDetail: null,
      });
      const apiId = HOTELS[id]?.apiId;
      if (apiId) {
        fetch(`https://apitest.fracspace.com/api/v1/stays/properties/${apiId}`, {
          headers: {
            "x-api-key": "Fracspace@2024",
          },
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("Property detail API response:", data);
            if (data?.data) {
              patch({ propertyDetail: data.data });
            }
          })
          .catch((err) => {
            console.error("Property detail API error:", err);
          });
      }
    },
    [patch]
  );

  const goHome = useCallback(() => {
    patch({ view: "home", modal: null, menuOpen: false, msg: "" });
  }, [patch]);

  const goHotels = useCallback(
    (closeMenuFirst = false) => {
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
    [patch, state.menuOpen]
  );

  const goPasses = useCallback(
    (closeMenuFirst = false) => {
      patch({
        view: "passes",
        modal: null,
        menuOpen: closeMenuFirst ? false : state.menuOpen,
        msg: "",
      });
    },
    [patch, state.menuOpen]
  );

  const goAccount = useCallback(() => {
    patch({ view: "account", modal: null, menuOpen: false });
  }, [patch]);

  const goLegal = useCallback(
    (v: "terms" | "privacy" | "cancellation") => {
      patch({ view: v, modal: null, menuOpen: false, msg: "" });
    },
    [patch]
  );

  const openLogin = useCallback(() => {
    patch({
      modal: "auth",
      authMode: "login",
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

  const getFreeUnits = useCallback(
    (hotelId: HotelId, roomId: string) => {
      const H = HOTELS[hotelId];
      const room = H.rooms.find((r) => r.id === roomId) || H.rooms[0];
      const diffDays = (a: string, b: string) =>
        Math.round(
          (new Date(b + "T00:00:00").getTime() -
            new Date(a + "T00:00:00").getTime()) /
            86400000
        );
      const stayN =
        state.checkIn && state.checkOut
          ? diffDays(state.checkIn, state.checkOut)
          : 0;
      const nights = stayN > 0 ? stayN : 1;
      const noDate = !state.checkIn || stayN <= 0;
      const out: string[] = [];
      for (let i = 0; i < room.count; i++) {
        const unitName = room.prefix + (room.start + i);
        if (
          noDate ||
          !isRoomBusy(state.bookings, hotelId, unitName, state.checkIn, nights)
        ) {
          out.push(unitName);
        }
      }
      return out;
    },
    [state.bookings, state.checkIn, state.checkOut]
  );

  const finishBooking = useCallback((via: "pass" | "pay") => {
    setState((prev) => {
      const H = HOTELS[prev.hotelId];
      const room = H.rooms.find((r) => r.id === prev.roomId) || H.rooms[0];
      const diffDays = (a: string, b: string) =>
        Math.round(
          (new Date(b + "T00:00:00").getTime() -
            new Date(a + "T00:00:00").getTime()) /
            86400000
        );
      const stayN =
        prev.checkIn && prev.checkOut
          ? diffDays(prev.checkIn, prev.checkOut)
          : 0;
      const nights = stayN > 0 ? stayN : 1;
      const end = addDays(prev.checkIn, nights);

      let alloc: string | null = null;
      for (let i = 0; i < room.count; i++) {
        const unitName = room.prefix + (room.start + i);
        if (!isRoomBusy(prev.bookings, prev.hotelId, unitName, prev.checkIn, nights)) {
          alloc = unitName;
          break;
        }
      }
      if (!alloc) return prev;

      const bk: Booking = {
        id: Date.now(),
        hotelId: prev.hotelId,
        roomName: room.name,
        cat: room.cat,
        unit: alloc,
        checkIn: prev.checkIn,
        checkOut: end,
        nights,
        via,
      };
      const nextPass =
        via === "pass" && prev.pass && room.cat
          ? {
              ...prev.pass,
              left: {
                ...prev.pass.left,
                [room.cat]: prev.pass.left[room.cat] - nights,
              },
            }
          : prev.pass;

      return {
        ...prev,
        bookings: [...prev.bookings, bk],
        pass: nextPass,
        modal: null,
        view: "account",
        msg:
          "Booked a " +
          room.name +
          " at " +
          H.name +
          ", " +
          nice(prev.checkIn) +
          " to " +
          nice(end) +
          (via === "pass" && room.upgrade
            ? ", with a " + inr(room.upgrade) + " suite upgrade"
            : "") +
          ". Confirmation sent to " +
          (prev.account?.email || "") +
          ".",
        msgOk: true,
      };
    });
  }, []);

  const book = useCallback(() => {
    const H = HOTELS[state.hotelId];
    const room = H.rooms.find((r) => r.id === state.roomId) || H.rooms[0];
    const left = passLeft(room.cat);
    const passUsable = left > 0;
    const method = state.method === "pass" && passUsable ? "pass" : "pay";
    const diffDays = (a: string, b: string) =>
      Math.round(
        (new Date(b + "T00:00:00").getTime() -
          new Date(a + "T00:00:00").getTime()) /
          86400000
      );
    const stayN =
      state.checkIn && state.checkOut
        ? diffDays(state.checkIn, state.checkOut)
        : 0;
    const nights = stayN > 0 ? stayN : 1;
    const alloc = getFreeUnits(state.hotelId, room.id)[0] || null;

    if (!state.checkIn) return patch({ bookErr: "Pick a check-in date." });
    if (!state.checkOut) return patch({ bookErr: "Pick a check-out date." });
    if (stayN <= 0) return patch({ bookErr: "Check-out must be after check-in." });
    if (method === "pass" && stayN > left) {
      return patch({
        bookErr: `You have ${left} pass ${left === 1 ? "night" : "nights"} left. Shorten your stay or pay now.`,
      });
    }
    if (!alloc) {
      return patch({
        bookErr: `No ${room.name} is free for these dates. Try another room type or other dates.`,
      });
    }
    if (!state.loggedIn) {
      return patch({
        modal: "auth",
        authMode: "signup",
        authStep: "form",
        authFor: "book",
        err: "",
        otp: "",
      });
    }
    if (method === "pass" && state.pass) {
      if (addDays(state.checkIn, nights) > addDays(state.pass.until, 1)) {
        return patch({
          bookErr: `Your stay must end before your pass expires on ${nice(state.pass.until)}.`,
        });
      }
      return finishBooking("pass");
    }
    patch({ modal: "roompay" });
  }, [state, passLeft, getFreeUnits, patch, finishBooking]);

  const payPass = useCallback(() => {
    const P = PASSES.find((p) => p.id === state.passId) || PASSES[0];
    patch({
      pass: {
        passId: P.id,
        comboIdx: state.comboIdx,
        left: { ...P.combos[state.comboIdx] },
        until: addMonths(P.months),
      },
      modal: null,
      view: "account",
      buyStep: "combo",
      msg: `Payment received. Your ${P.name} is active. Press Book on a hotel below to use your nights.`,
      msgOk: true,
    });
  }, [state.passId, state.comboIdx, patch]);

  const authNext = useCallback(() => {
    const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    const validPhone = (p: string) => /^[6-9]\d{9}$/.test(p);

    if (state.authStep === "form") {
      if (state.authMode === "signup") {
        if (!state.name.trim()) return patch({ err: "Enter your name." });
        if (!validEmail(state.email))
          return patch({ err: "Enter a valid email address." });
        if (!validPhone(state.phone))
          return patch({ err: "Enter a 10-digit Indian mobile number." });
      } else if (
        !validEmail(state.loginVal.trim()) &&
        !validPhone(state.loginVal.trim())
      ) {
        return patch({
          err: "Enter your email or 10-digit mobile number.",
        });
      }
      return patch({ authStep: "otp", otp: "", err: "" });
    }

    if (state.otp !== "123456") {
      return patch({ err: "That code is not right. Check it and try again." });
    }

    let acct: Account;
    let keep = false;
    if (state.authMode === "signup") {
      keep = !!(
        state.account &&
        (state.account.email === state.email ||
          state.account.phone === state.phone)
      );
      acct = keep && state.account
        ? state.account
        : {
            name: state.name.trim(),
            email: state.email,
            phone: state.phone,
          };
    } else {
      const v = state.loginVal.trim();
      keep = !!(
        state.account &&
        (v === state.account.email || v === state.account.phone)
      );
      acct = keep && state.account
        ? state.account
        : {
            name: "Guest",
            email: validEmail(v) ? v : "[EMAIL]",
            phone: validPhone(v) ? v : "[PHONE]",
          };
    }

    const base: Partial<StaysState> = {
      loggedIn: true,
      account: acct,
      otp: "",
      err: "",
      pass: keep ? state.pass : null,
      bookings: keep ? state.bookings : [],
    };

    if (state.authFor === "buy") {
      return patch({ ...base, modal: "buy", buyStep: "pay" });
    }
    if (state.authFor === "book") {
      patch({
        ...base,
        modal: state.checkIn && state.checkOut ? "roompay" : null,
      });
      return;
    }
    patch({ ...base, modal: null, view: "account" });
  }, [state, patch]);

  const cancelBooking = useCallback((b: Booking) => {
    setState((prev) => {
      const nextPass =
        b.via === "pass" && prev.pass && b.cat
          ? {
              ...prev.pass,
              left: {
                ...prev.pass.left,
                [b.cat]: (prev.pass.left[b.cat] || 0) + b.nights,
              },
            }
          : prev.pass;
      return {
        ...prev,
        bookings: prev.bookings.filter((x) => x.id !== b.id),
        pass: nextPass,
        msg:
          b.via === "pass"
            ? `Booking cancelled. ${b.nights} ${
                b.nights === 1 ? "night" : "nights"
              } returned to your pass.`
            : "Booking cancelled. Refund as per [YOUR REFUND POLICY].",
        msgOk: true,
      };
    });
  }, []);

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
    calClear: () => patch({ checkIn: "", checkOut: "", calPick: "in" }),
    selectRoom: (roomId) => {
      const H = HOTELS[state.hotelId];
      const r = H.rooms.find((x) => x.id === roomId) || H.rooms[0];
      patch({
        roomId,
        bookErr: "",
        method: passLeft(r.cat) > 0 ? "pass" : "pay",
      });
    },
    setMethod: (method) => patch({ method, bookErr: "" }),
    pickPassMethod: () => {
      const H = HOTELS[state.hotelId];
      const room = H.rooms.find((r) => r.id === state.roomId) || H.rooms[0];
      const left = passLeft(room.cat);
      if (left > 0) {
        patch({ method: "pass", bookErr: "" });
      } else if (!state.loggedIn && room.cat) {
        patch({
          modal: "auth",
          authMode: "login",
          authStep: "form",
          authFor: "login",
          err: "",
          otp: "",
        });
      }
    },
    book,
    payRoom: () => finishBooking("pay"),
    openBuyPass: (passId) =>
      patch({
        modal: "buy",
        buyStep: "combo",
        passId,
        comboIdx: 0,
        err: "",
      }),
    setComboIdx: (comboIdx) => patch({ comboIdx }),
    buyContinue: () =>
      state.loggedIn
        ? patch({ buyStep: "pay" })
        : patch({
            modal: "auth",
            authMode: "signup",
            authStep: "form",
            authFor: "buy",
            err: "",
            otp: "",
          }),
    buyBack: () => patch({ buyStep: "combo" }),
    payPass,
    setName: (name) => patch({ name }),
    setEmail: (email) => patch({ email: email.trim() }),
    setPhone: (phone) => patch({ phone: phone.replace(/\D/g, "").slice(0, 10) }),
    setLoginVal: (loginVal) => patch({ loginVal }),
    setOtp: (otp) => patch({ otp: otp.replace(/\D/g, "").slice(0, 6), err: "" }),
    authSwitch: () =>
      setState((prev) => ({
        ...prev,
        authMode: prev.authMode === "signup" ? "login" : "signup",
        err: "",
      })),
    authNext,
    logout: () => patch({ loggedIn: false, view: "home", msg: "" }),
    cancelBooking,
    passLeft,
    getFreeUnits,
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
