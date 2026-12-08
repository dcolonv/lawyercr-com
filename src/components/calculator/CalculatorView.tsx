import {
  ACT_KINDS,
  NOTARY_TARIFF,
  type ActKind,
  type CalculatorInput,
  type CalculatorOutcome,
} from "@/lib/notary-fee";
import { formatColones, formatDate, formatDollars, formatRate } from "@/lib/format";
import { TRANSFER_CHARGES, transferCharges } from "@/lib/transfer-costs";

type Props = {
  input: CalculatorInput;
  outcome: CalculatorOutcome;
  /** Present in the browser; absent in the server-rendered fallback. */
  onChange?: (patch: Partial<CalculatorInput>) => void;
  /** Extra controls under the result (the copy-link button in the browser). */
  actions?: React.ReactNode;
};

const ordinal = ["First", "Next", "Next", "Remaining"];

function Money({ colones, rate }: { colones: number; rate: number | null }) {
  return (
    <>
      {formatColones(colones)}
      {/* On a phone the dollar figure goes on its own line, so the column stays in view. */}
      {rate ? <span className="block text-muted sm:inline"> ({formatDollars(colones / rate)})</span> : null}
    </>
  );
}

function Result({ input, outcome }: { input: CalculatorInput; outcome: CalculatorOutcome }) {
  if (!outcome.ok) {
    return (
      <p className="font-display text-[1.25rem] font-semibold [font-stretch:88%]">
        Enter a value to see the minimum fee.
      </p>
    );
  }
  const { result, rate } = outcome;
  const act = ACT_KINDS[result.act];
  const payable = input.vat ? result.total : result.fee;
  return (
    <div>
      <p className="label">
        Minimum notary fee{input.vat ? ", with VAT" : ", before VAT"}
      </p>
      <p className="num mt-1 text-[clamp(2.25rem,1.6rem+3vw,3.25rem)] font-extrabold leading-none text-ink">
        {formatColones(payable)}
      </p>
      {rate ? (
        <p className="num mt-1 whitespace-normal text-[1.25rem] text-muted">
          about {formatDollars(payable / rate)} at ₡{rate} per dollar
        </p>
      ) : null}

      <div className="table-wrap mt-6">
        <table>
          <caption className="sr-only">How the fee is worked out</caption>
          <thead>
            <tr>
              <th scope="col">Part of the value</th>
              <th scope="col">Rate</th>
              <th scope="col" className="text-right">
                Fee
              </th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, index) => (
              <tr key={row.from}>
                <td>
                  {result.rows.length === 1 ? "The whole value, " : `${ordinal[index]} `}
                  <span className="num">{formatColones(row.portion)}</span>
                </td>
                <td className="num">{formatRate(row.rate)}</td>
                <td className="num text-right">{formatColones(row.fee)}</td>
              </tr>
            ))}
            {result.rows.length > 1 || result.act !== "general" ? (
              <tr>
                <td colSpan={2}>General tariff (art. 74)</td>
                <td className="num text-right">{formatColones(result.scaleFee)}</td>
              </tr>
            ) : null}
            {result.act !== "general" ? (
              <tr>
                <td colSpan={2}>
                  {result.act === "half" ? "Half" : "A quarter"} of the tariff ({act.article})
                </td>
                <td className="num text-right">{formatColones(result.adjustedFee)}</td>
              </tr>
            ) : null}
            {result.minimumApplied ? (
              <tr>
                <td colSpan={2}>
                  Below the legal floor, so the floor applies (art. 74)
                </td>
                <td className="num text-right">{formatColones(result.fee)}</td>
              </tr>
            ) : null}
            <tr>
              <td colSpan={2} className="font-bold">
                Minimum fee before VAT
              </td>
              <td className="num text-right font-bold">
                <Money colones={result.fee} rate={rate} />
              </td>
            </tr>
            {input.vat ? (
              <>
                <tr>
                  <td colSpan={2}>VAT at {formatRate(NOTARY_TARIFF.vatRate)}</td>
                  <td className="num text-right">{formatColones(result.vat)}</td>
                </tr>
                <tr>
                  <td colSpan={2} className="font-bold">
                    Minimum fee with VAT
                  </td>
                  <td className="num text-right font-bold">
                    <Money colones={result.total} rate={rate} />
                  </td>
                </tr>
              </>
            ) : null}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[1.0625rem] leading-[1.5]">
        Before VAT that is {formatRate(Number(result.shareOfValue.toFixed(5)))} of{" "}
        <span className="num">{formatColones(result.value)}</span>. A notary may not charge less
        than this, and may charge up to 50% more only if you agreed to it in writing.
      </p>
      {result.act === "general" ? <TransferTable value={result.value} fee={payable} rate={rate} /> : null}
    </div>
  );
}

/** What the State and the stamps add when the deed transfers real estate. */
function TransferTable({ value, fee, rate }: { value: number; fee: number; rate: number | null }) {
  const charges = transferCharges(value);
  const all = charges.total + fee;
  return (
    <div className="mt-8">
      {/* An h2 in the outline (the result has no heading above it), set at h3 size. */}
      <h2 className="text-[1.375rem] leading-[1.2]">If the deed transfers a property</h2>
      <p className="mt-2 text-[1.0625rem] leading-[1.5]">
        A sale also pays these taxes, registry fee and stamps, worked out on the same value. By
        law they are owed in equal parts by buyer and seller unless the contract says otherwise.
      </p>
      <div className="table-wrap mt-4">
        <table>
          <caption className="sr-only">Taxes, registry fee and stamps on a property transfer</caption>
          <thead>
            <tr>
              <th scope="col">Charge</th>
              <th scope="col">How it is set</th>
              <th scope="col" className="text-right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {charges.rows.map((row) => (
              <tr key={row.id}>
                <td>
                  {row.label}
                  <br />
                  <a href={row.url} target="_blank" rel="noopener" className="text-[0.9375rem] text-muted">
                    {row.law}
                  </a>
                </td>
                <td>{row.basis}</td>
                <td className="num text-right">{formatColones(row.amount)}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={2} className="font-bold">
                Taxes, registry fee and stamps
              </td>
              <td className="num text-right font-bold">
                <Money colones={charges.total} rate={rate} />
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="font-bold">
                With the notary fee above
              </td>
              <td className="num text-right font-bold">
                <Money colones={all} rate={rate} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[1rem] leading-[1.5] text-muted">
        That is {formatRate(Number((all / value).toFixed(4)))} of the value. The law charges these
        on the higher of the price and the value on record, so enter the higher one. Not included:
        any discount the Registry applies, charges for a mortgage, and anything your notary bills
        separately, such as due diligence, certificates or a company. Rates read on{" "}
        {formatDate(TRANSFER_CHARGES.checkedOn, "long")}.
      </p>
    </div>
  );
}

/**
 * The calculator’s form and result. Shared by the server-rendered fallback
 * (the default example, worked out by the same function) and the client
 * component that recalculates as you type.
 */
export function CalculatorView({ input, outcome, onChange, actions }: Props) {
  const interactive = onChange !== undefined;
  const valueError = !outcome.ok && outcome.field === "value" ? outcome.message : null;
  const rateError = !outcome.ok && outcome.field === "rate" ? outcome.message : null;
  const text = (key: "value" | "rate") =>
    interactive
      ? {
          value: input[key],
          onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
            onChange({ [key]: event.target.value }),
        }
      : { defaultValue: input[key] };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
      <form
        method="get"
        className="space-y-5"
        onSubmit={interactive ? (event) => event.preventDefault() : undefined}
        noValidate
      >
        <div>
          <label htmlFor="calc-value" className="label block">
            Value of the transaction
          </label>
          <div className="mt-1 grid grid-cols-[1fr_auto] gap-2">
            <input
              id="calc-value"
              name="value"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              className="field num"
              aria-invalid={valueError ? true : undefined}
              aria-describedby={valueError ? "calc-value-error" : undefined}
              {...text("value")}
            />
            <label className="block">
              <span className="sr-only">Currency</span>
              <select
                name="currency"
                className="field"
                {...(interactive
                  ? {
                      value: input.currency,
                      onChange: (event: React.ChangeEvent<HTMLSelectElement>) =>
                        onChange({ currency: event.target.value === "USD" ? "USD" : "CRC" }),
                    }
                  : { defaultValue: input.currency })}
              >
                <option value="CRC">Colones (₡)</option>
                <option value="USD">US dollars ($)</option>
              </select>
            </label>
          </div>
          {valueError ? (
            <p id="calc-value-error" className="mt-1.5 text-[1rem] font-semibold text-alert">
              {valueError}
            </p>
          ) : null}
        </div>

        {input.currency === "USD" ? (
          <div>
            <label htmlFor="calc-rate" className="label block">
              Exchange rate, colones per US dollar
            </label>
            <input
              id="calc-rate"
              name="rate"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              placeholder="For example 505.20…"
              className="field num mt-1"
              aria-invalid={rateError ? true : undefined}
              aria-describedby="calc-rate-help"
              {...text("rate")}
            />
            <p
              id="calc-rate-help"
              className={`mt-1.5 text-[1rem] ${rateError ? "font-semibold text-alert" : "text-muted"}`}
            >
              {rateError ?? "The scale is set in colones, so dollars are converted first."} The{" "}
              <a href="https://www.bccr.fi.cr/" target="_blank" rel="noopener">
                Central Bank of Costa Rica
              </a>{" "}
              publishes the reference rate each day.
            </p>
          </div>
        ) : null}

        <fieldset>
          <legend className="label">Kind of act</legend>
          <div className="mt-1.5 space-y-2 pointer-coarse:space-y-0">
            {(Object.keys(ACT_KINDS) as ActKind[]).map((kind) => (
              <label key={kind} className="flex cursor-pointer gap-3 text-[1.0625rem] leading-[1.4] pointer-coarse:py-2.5">
                <input
                  type="radio"
                  name="act"
                  value={kind}
                  className="mt-[0.3em] size-4 shrink-0 accent-stamp"
                  {...(interactive
                    ? { checked: input.act === kind, onChange: () => onChange({ act: kind }) }
                    : { defaultChecked: input.act === kind })}
                />
                <span>
                  {ACT_KINDS[kind].label}{" "}
                  <span className="text-muted">({ACT_KINDS[kind].article})</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-[1rem] leading-[1.45] text-muted">
            {ACT_KINDS[input.act].examples}
          </p>
        </fieldset>

        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[1.0625rem]">
          <input
            type="checkbox"
            name="vat"
            value="1"
            className="size-4 accent-stamp"
            {...(interactive
              ? { checked: input.vat, onChange: (event) => onChange({ vat: event.target.checked }) }
              : { defaultChecked: input.vat })}
          />
          Add {formatRate(NOTARY_TARIFF.vatRate)} VAT
        </label>

        {interactive ? null : (
          <button type="submit" className="btn">
            Work out the fee
          </button>
        )}
      </form>

      <section aria-label="Result" aria-live="polite" className="min-w-0">
        <Result input={input} outcome={outcome} />
        {actions}
        <p className="label mt-5">
          Notary scale from {NOTARY_TARIFF.decree}, articles 74 to 76, read on{" "}
          {formatDate(NOTARY_TARIFF.checkedOn, "long")}.{" "}
          <a href={NOTARY_TARIFF.sourceUrl} target="_blank" rel="noopener">
            Read the decree (PDF, in Spanish)
          </a>
          .
        </p>
      </section>
    </div>
  );
}
