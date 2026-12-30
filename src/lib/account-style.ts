import { PRIVACY_PATH } from "@/lib/site";

// Clerk's own styles are in the "clerk" layer, see globals.css, so classes win.
export const ACCOUNT_STYLE = {
  cssLayerName: "clerk",
  options: {
    socialButtonsVariant: "blockButton",
    shimmer: false,
    privacyPageUrl: PRIVACY_PATH,
  },
  variables: {
    colorPrimary: "var(--primary)",
    colorPrimaryForeground: "var(--primary-foreground)",
    colorForeground: "var(--foreground)",
    colorMutedForeground: "var(--muted-foreground)",
    colorNeutral: "var(--foreground)",
    colorDanger: "var(--destructive)",
    colorSuccess: "var(--saving)",
    colorBackground: "var(--background)",
    colorInput: "var(--background)",
    colorInputForeground: "var(--foreground)",
    colorBorder: "var(--foreground)",
    colorRing: "var(--ring)",
    borderRadius: "0.25rem",
    fontFamily: "var(--font-sans)",
    fontSize: { xs: "15px", sm: "16px", md: "18px", lg: "20px", xl: "32px" },
    fontWeight: { normal: 400, medium: 700, semibold: 800, bold: 900 },
  },
  elements: {
    header: "items-start gap-2 text-left",
    headerTitle: "text-4xl leading-none font-black tracking-tight",
    socialButtons: "flex flex-col gap-3",
    socialButtonsBlockButton:
      "h-13.5 rounded-full border-2 border-foreground shadow-none",
    socialButtonsBlockButtonText: "text-xl font-extrabold text-foreground",
    formFieldInput:
      "h-13.5 max-h-none rounded-full border-2 border-foreground px-5 text-xl shadow-none",
    formButtonPrimary:
      "h-13.5 rounded-full text-xl font-extrabold shadow-none after:hidden",
    buttonArrowIcon: "hidden",
    identityPreview: "m-0 justify-start",
    identityPreviewText: "text-lg text-foreground",
    otpCodeField: "self-start",
    formResendCodeLink: "self-start",
    otpCodeFieldInputs: "justify-start gap-2",
    otpCodeFieldInputContainer: "h-14",
    otpCodeFieldInput:
      "h-14 max-h-none w-11.5 border-2 border-foreground text-3xl font-black shadow-none",
    footer: "border-0 bg-none bg-background",
    footerItem: "border-0",
  },
} as const;

// From the right on a computer, from the bottom on a phone.
export const LOGIN_PANEL_STYLE = {
  elements: {
    modalBackdrop:
      "w-full items-end justify-end bg-black/10 backdrop-blur-xs md:items-stretch",
    modalContent:
      "m-0 w-full animate-in p-0 duration-250 max-md:slide-in-from-bottom md:h-dvh md:w-120 md:slide-in-from-right",
    rootBox: "w-full",
    cardBox:
      "w-full max-w-none rounded-b-none border-0 bg-background shadow-none md:h-full md:rounded-none md:bg-[position:right_48px_bottom_100px] md:bg-no-repeat md:[@media(min-height:760px)]:bg-[url(/logo-bars.svg)]",
    card: "border-0 bg-transparent px-4 pt-6 pb-4 shadow-none md:flex-1 md:justify-start md:px-12 md:pt-24",
    headerTitle: "md:text-5xl",
    footer: "bg-transparent md:px-4 md:pb-3",
    modalCloseButton:
      "top-3.5 right-2 size-11 text-foreground md:top-6 md:right-6",
  },
};

// Tabs above a white card, like the price chart on the product page.
export const ACCOUNT_SETTINGS_STYLE = {
  elements: {
    rootBox: "w-full",
    cardBox:
      "flex h-auto min-h-0 w-full max-w-none flex-col overflow-visible rounded-none border-0 bg-transparent shadow-none",
    navbar:
      "static flex w-full max-w-none flex-none transform-none flex-row items-center justify-between border-0 bg-none bg-transparent p-0 pl-2.5 max-md:[&>*:last-child:not(:first-child)]:hidden [&>*:last-child:not(:first-child)]:m-0 [&>*:last-child:not(:first-child)]:w-auto [&>*:last-child:not(:first-child)]:p-0 [&>div:first-of-type]:p-0 [&>div:first-of-type>:first-child]:hidden",
    navbarButtons: "flex-row gap-1.5",
    navbarButton:
      "h-12.5 -skew-x-9 rounded-none bg-brand-tab px-5.5 text-xl font-extrabold text-foreground opacity-100 data-[active=true]:bg-background *:skew-x-9",
    navbarButtonIcon: "hidden",
    navbarMobileMenuRow: "hidden",
    scrollBox: "w-full rounded-none border-0 bg-background shadow-none",
  },
};
