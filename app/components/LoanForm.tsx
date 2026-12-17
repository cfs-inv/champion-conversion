"use client";

import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function LoanForm({
  slug,
  attribution,
  lang = "en",
  defaultState,
  allowedStates,
}: {
  slug?: string;
  lang?: "en" | "es";
  defaultState?: string;
  allowedStates?: string[];
  attribution?: {
    partner?: string;
    brand?: string;
    location?: string;
    trafficSource?: string;
    mainSource?: string;
    utmCampaign?: string;
    utmSource?: string;
    utmMedium?: string;
  };
}) {

  const translations = {
  en: {
    contactTitle: "Contact Information",
    contactDescription: "Drop your info below, it only takes a few minutes.",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone number",
    selectState: "Select state",
    zipCode: "Zip Code",
    continue: "Continue →",

    vehicleTitle: "Vehicle Information",
    year: "Year",
    make: "Make",
    model: "Model",
    mileage: "Mileage",
    trim: "Trim (optional)",
    paidOff: "Vehicle Paid Off?",
    yes: "Yes",
    no: "No",

    terms: "I accept the Terms and Conditions",
    back: "← Back",
    submit: "Get My Cash",

    contactError: "Please complete all required contact fields.",
    vehicleError:
      "Please complete vehicle information and accept the terms.",
  },

  es: {
    contactTitle: "Información de Contacto",
    contactDescription:
      "Ingresa tu información a continuación. Solo te tomará unos minutos.",
    firstName: "Nombre",
    lastName: "Apellido",
    email: "Correo electrónico",
    phone: "Número de teléfono",
    selectState: "Selecciona tu estado",
    zipCode: "Código postal",
    continue: "Continuar →",

    vehicleTitle: "Información del Vehículo",
    year: "Año",
    make: "Marca",
    model: "Modelo",
    mileage: "Millaje",
    trim: "Versión (opcional)",
    paidOff: "¿Tu vehículo está pagado?",
    yes: "Sí",
    no: "No",

    terms: "Acepto los Términos y Condiciones",
    back: "← Volver",
    submit: "Mandar Solicitud",

    contactError:
      "Por favor completa todos los campos de contacto requeridos.",
    vehicleError:
      "Por favor completa la información del vehículo y acepta los términos.",
  },
};

const allStates = [
  "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL",
  "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY",
  "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO",
  "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC",
  "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
  "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI",
  "WY",
];

const visibleStates = allowedStates
  ? allStates.filter((state) => allowedStates.includes(state))
  : allStates;


const modelLooksLikeAddress = (value: string) => {
  return /^\d+\s+.+\b(street|st|avenue|ave|road|rd|drive|dr|lane|ln|boulevard|blvd|court|ct|parkway|pkwy|highway|hwy)\b/i.test(value);
};

const t = translations[lang];

  const searchParams = useSearchParams();

  const partner = searchParams.get("partner") ?? attribution?.partner ?? "";
  const brand = attribution?.brand ?? "Champion";
  const location = searchParams.get("location") ?? attribution?.location ?? "";
  const trafficSource = searchParams.get("traffic_source") ?? attribution?.trafficSource ?? "";
  const mainSource = searchParams.get("main_source") ?? attribution?.mainSource ??"";
  const utmCampaign = searchParams.get("utm_campaign") ?? attribution?.utmCampaign ?? "";
  const utmSource = searchParams.get("utm_source") ?? attribution?.utmSource ?? "";
  const utmMedium = searchParams.get("utm_medium") ?? attribution?.utmMedium ?? "";

  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const [gclid, setGclid] = useState("");
  useEffect(() => {
    const fromUrl = searchParams.get("gclid");
    if (fromUrl) {
      document.cookie = `gclid=${fromUrl};max-age=${90 * 24 * 60 * 60};path=/`;
    }
    const fromCookie =
      document.cookie.match(/(?:^|;\s*)gclid=([^;]*)/)?.[1] ?? "";
    setGclid(fromUrl || fromCookie || "");
  }, [searchParams]);

  const formRef = useRef<HTMLFormElement>(null);
  const leadIdRef = useRef(crypto.randomUUID());

  const handleNext = () => {
    const form = formRef.current;
    if (!form) return;

    const nameFirst = (form.elements.namedItem("Name_First") as HTMLInputElement)?.value.trim();
    const nameLast = (form.elements.namedItem("Name_Last") as HTMLInputElement)?.value.trim();
    const email = (form.elements.namedItem("Email") as HTMLInputElement)?.value.trim();
    const phone = (form.elements.namedItem("PhoneNumber_countrycode") as HTMLInputElement)?.value.trim();
    const state = (form.elements.namedItem("Dropdown") as HTMLSelectElement)?.value;
    const zip = (form.elements.namedItem("Number") as HTMLInputElement)?.value.trim();

    if (!nameFirst || !nameLast || !email || !phone || !state || !zip) {
      setError("Please complete all required contact fields.");
      return;
    }

    setError("");
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();
    
    const form = formRef.current;
    if (!form) return;

    const year = (form.elements.namedItem("Number1") as HTMLInputElement)?.value.trim();
    const make = (form.elements.namedItem("SingleLine") as HTMLInputElement)?.value.trim();
    const model = (form.elements.namedItem("SingleLine1") as HTMLInputElement)?.value.trim();
    const mileage = (form.elements.namedItem("Number2") as HTMLInputElement)?.value.trim();
    const terms = (form.elements.namedItem("TermsConditions") as HTMLInputElement)?.checked;

    if (!year || !make || !model || !mileage || !terms) {
      setError("Please complete vehicle information and accept the terms.");
      return;
    }


if (modelLooksLikeAddress(model)) {
  setError(
    lang === "es"
      ? "Parece que ingresaste una dirección en el campo de modelo. Por favor verifica la información de tu vehículo."
      : "It looks like you entered an address in the vehicle model field. Please check your vehicle information."
  );
  return;
}

    const nameFirst = (form.elements.namedItem("Name_First") as HTMLInputElement)?.value.trim();
    const nameLast = (form.elements.namedItem("Name_Last") as HTMLInputElement)?.value.trim();
    const email = (form.elements.namedItem("Email") as HTMLInputElement)?.value.trim();
    const phone = (form.elements.namedItem("PhoneNumber_countrycode") as HTMLInputElement)?.value.trim();
    const state = (form.elements.namedItem("Dropdown") as HTMLSelectElement)?.value.trim();

    // GUARDAR EN LOCALSTORAGE CON ABSOLUTA CERTEZA
    localStorage.setItem("lead_uuid", leadIdRef.current);
    localStorage.setItem("first_name", nameFirst);
    localStorage.setItem("last_name", nameLast);
    localStorage.setItem("phone", phone);
    localStorage.setItem("email", email);
    localStorage.setItem("state", state);
    localStorage.setItem("main_source", mainSource);
    localStorage.setItem("traffic_source", trafficSource);
    localStorage.setItem("brand", brand);

    setError("");

    sessionStorage.setItem("application_submitted", "true");

    setTimeout(() => {
      form.submit();
    }, 150); 
  };

  return (
    <form
      ref={formRef}
      action="https://forms.zohopublic.com/aldobettoni/form/HowMuchCashCanIGet/formperma/_7QZPbqw75roce4FyKL16X78kNdOIebf31pErloe50U/htmlRecords/submit"
      method="POST"
      acceptCharset="UTF-8"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      className="loan-form"
    >
      
<input type="hidden" name="zf_redirect_url" value="https://apply.championcashloans.com/thankyou" />
      <input type="hidden" name="zc_gad" value={gclid} readOnly />
      <input type="hidden" name="SingleLine17" value={gclid} readOnly />

      {/* Hidden Fields del usuario */}
      <input type="hidden" name="SingleLine4" value={brand} />
      <input type="hidden" name="SingleLine10" value={partner} />
      <input type="hidden" name="SingleLine11" value={location} />
      <input type="hidden" name="SingleLine7" value={mainSource} />
      <input type="hidden" name="SingleLine12" value={trafficSource} />
      <input type="hidden" name="SingleLine13" value={utmCampaign} />
      <input type="hidden" name="SingleLine14" value={utmMedium} />
      <input type="hidden" name="SingleLine15" value={utmSource} />
      <input type="hidden" name="SingleLine3" value={leadIdRef.current} />
      <input type="hidden" name="SingleLine16" value="Fresh Lead" />
      <input type="hidden" name="SingleLine8" value="Confirm and take app" />

      {/* STEP 1 */}
      <div className={`form-step ${step === 1 ? "active" : ""}`}>
        <h2>{t.contactTitle}</h2>
<p>{t.contactDescription}</p>

<input name="Name_First" placeholder={t.firstName} />
        <input name="Name_Last" placeholder={t.lastName} />
        <input name="Email" placeholder={t.email} type="email" />
        <input name="PhoneNumber_countrycode" placeholder={t.phone} />

        <select
  name="Dropdown"
  aria-label="Select State"
  defaultValue={defaultState ?? ""}
>
  <option value="">{t.selectState}</option>

  {visibleStates.map((state) => (
    <option key={state} value={state}>
      {state}
    </option>
  ))}
</select>

        <input name="Number" type="text" placeholder={t.zipCode} />

        {error && <p className="form-error">{t.contactError}</p>}

        <button data-track="start_application" type="button" onClick={handleNext}>
          {t.continue}
        </button>
      </div>

      {/* STEP 2 */}
      <div className={`form-step ${step === 2 ? "active" : ""}`}>
        <h3>{t.vehicleTitle}</h3>

        <input name="Number1" placeholder={t.year} type="number" />

        <input
  name="SingleLine"
  placeholder={t.make}
  autoComplete="off"
/>

<input
  name="SingleLine1"
  placeholder={t.model}
  maxLength={40}
  autoComplete="off"
/>

        <input name="Number2" placeholder={t.mileage} type="number" />
        <input name="SingleLine2" placeholder={t.trim} />

        <select name="Dropdown1">
          <option value="">{t.paidOff}</option>
          <option value={t.yes}>{t.yes}</option>
          <option value={t.no}>{t.no}</option>
        </select>

        <div className="terms">
          <input type="checkbox" name="TermsConditions" id="TermsConditions" />
          <label htmlFor="TermsConditions">{t.terms}</label>
        </div>
    
        {error && <p className="form-error">{error}</p>}

        <div className="step-buttons">
          <button type="button" onClick={() => setStep(1)}>
            {t.back}
          </button>
          <button data-track="submit_step1" type="submit">{t.submit}</button>
        </div>
      </div>
    </form>
  );
}