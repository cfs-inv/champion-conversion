
declare module "react" {
  interface InputHTMLAttributes<T> {
    compname?: string;
    phoneFormat?: string;
    isCountryCodeEnabled?: string;
  }
}

type PromotionFormProps = {
  campaign: "thanksgiving" | "blackfriday" | "holiday2026";
  showPromoCode?: boolean;
};

export default function PromotionForm({
  campaign,
  showPromoCode = false,
}: PromotionFormProps) {
  const campaignConfig = {
    thanksgiving: {
      pageClass: "tg-page",
      formClass: "tg-form",
      campaignId: "TG_CLIENTS_2026",
      heading: "Refinance your current loan and get a $50 Gift Card!",
    },
    blackfriday: {
      pageClass: "bf-page",
      formClass: "bf-form",
      campaignId: "BF_CLIENTS_2026",
      heading: "Black Friday Bonus: Get a $50 Gift Card!",
    },
    holiday2026: {
      pageClass: "holiday-page",
      formClass: "holiday-form",
      campaignId: "HOLIDAY_REFI_2026",
      heading: "Explore Your Refinancing Options This Holiday Season",
    },
  };

  const { pageClass, formClass, campaignId, heading } =
    campaignConfig[campaign];

  return (
    <div className={pageClass}>
      <form
        action="https://forms.zohopublic.com/aldobettoni/form/Refinanceyourcurrentloanbrandgeta50GiftCard/formperma/V1jA2Kn7fx9R0avtMZkQgZa4GeLOZreoGljL3G51BVs/htmlRecords/submit"
        name="form"
        className={formClass}
        id={`form-${campaign}`}
        method="POST"
        acceptCharset="UTF-8"
        encType="multipart/form-data"
      >
        <input type="hidden" name="zf_referrer_name" value="" />
        <input type="hidden" name="zf_redirect_url" value="" />
        <input type="hidden" name="zc_gad" value="" />

        <input type="hidden" name="SingleLine1" value={campaignId} />
        <input type="hidden" name="SingleLine3" value="Refinance" />
        <input type="hidden" name="SingleLine2" value="Refinance" />
        <input type="hidden" name="SingleLine4" value="NA" />
        <input type="hidden" name="SingleLine5" value="NA" />
        <input type="hidden" name="SingleLine6" value="NA" />
        <input type="hidden" name="SingleLine7" value="NA" />

        <h2>{heading}</h2>

        <label htmlFor={`${campaign}-firstName`}>First Name *</label>
        <input
          id={`${campaign}-firstName`}
          type="text"
          name="Name_First"
          maxLength={255}
          autoComplete="given-name"
          required
        />

        <label htmlFor={`${campaign}-lastName`}>Last Name *</label>
        <input
          id={`${campaign}-lastName`}
          type="text"
          name="Name_Last"
          maxLength={255}
          autoComplete="family-name"
          required
        />

        <label htmlFor={`${campaign}-email`}>Email *</label>
        <input
          id={`${campaign}-email`}
          type="email"
          name="Email"
          autoComplete="email"
          required
        />

        <label htmlFor={`${campaign}-phone`}>Phone *</label>
        <input
          id={`${campaign}-phone`}
          type="tel"
          compname="PhoneNumber"
          name="PhoneNumber_countrycode"
          phoneFormat="1"
          isCountryCodeEnabled="false"
          maxLength={20}
          autoComplete="tel"
          required
        />

        {showPromoCode && (
  <>
    <label htmlFor={`${campaign}-promoCode`}>
      Promotional Code *
    </label>
    <input
      id={`${campaign}-promoCode`}
      type="text"
      name="SingleLine"
      maxLength={255}
      required
    />
  </>
)}

<button type="submit">Explore My Options</button>
      </form>
    </div>
  );
}
