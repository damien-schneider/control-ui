"use client";

import type { ChangeEventHandler, ComponentProps, ComponentType, CSSProperties, Ref, SVGProps } from "react";
import { lazy, Suspense, useState } from "react";
import type { EmbeddedFlagProps, Labels } from "react-phone-number-input";
import PhoneNumberInput, { type Country, getCountryCallingCode, parsePhoneNumber, type Value } from "react-phone-number-input/max";

import { knobOverrides } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { FieldKnobStyle } from "@/components/control-ui/knob-contracts/field-knobs";
import type { PhoneInputKnobStyle } from "@/components/control-ui/knob-contracts/phone-input-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { normalizePhoneInputText, normalizePhoneInputValue } from "@/components/control-ui/lib/phone-input-format";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/control-ui/ui/command";
import { Input } from "@/components/control-ui/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/control-ui/ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/control-ui/ui/popover";

export type PhoneInputValue = Value;
export type PhoneInputCountry = Country;

type CountryOptionOrder = PhoneInputCountry | "XX" | "🌐" | "|" | "..." | "…";

export type PhoneInputProps = Omit<ComponentProps<"input">, "defaultValue" | "size" | "style" | "type" | "value"> & {
  size?: ControlSize;
  value?: PhoneInputValue | string;
  defaultValue?: PhoneInputValue | string;
  onValueChange?: (value?: PhoneInputValue) => void;
  defaultCountry?: PhoneInputCountry;
  countries?: PhoneInputCountry[];
  labels?: Labels;
  locales?: string | string[];
  countryOptionsOrder?: CountryOptionOrder[];
  onCountryChange?: (country?: PhoneInputCountry) => void;
  countryCallingCodeEditable?: boolean;
  addInternationalOption?: boolean;
  countrySearchPlaceholder?: string;
  countrySearchLabel?: string;
  countryEmptyMessage?: string;
  countrySelectedLabel?: string;
  "data-invalid"?: boolean | string;
  style?: CSSProperties & FieldKnobStyle & PhoneInputKnobStyle;
};

type CountrySelectOption = {
  value?: PhoneInputCountry;
  label: string;
};

type PhoneCountrySelectProps = {
  value?: PhoneInputCountry;
  options: CountrySelectOption[];
  onChange: (country?: PhoneInputCountry) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  disabled?: boolean;
  readOnly?: boolean;
  "aria-label"?: string;
  searchPlaceholder?: string;
  searchLabel?: string;
  emptyMessage?: string;
  selectedLabel?: string;
  knobStyle?: CSSProperties;
};

type PhoneInputControlProps = ComponentProps<typeof Input> & {
  normalizationCountry?: PhoneInputCountry;
  onNativeChange?: ChangeEventHandler<HTMLInputElement>;
  submitValue?: string;
};

// country-flag-icons accepts SVG props; react-phone-number-input requires title.
type FlagComponent = ComponentType<SVGProps<SVGSVGElement> & EmbeddedFlagProps>;
// every country's artwork is 52 kB compressed, so it loads beside the input instead of ahead of it
const FlagArtwork = lazy(async () => {
  const { default: artwork } = await import("react-phone-number-input/flags");
  const flags: Partial<Record<PhoneInputCountry, FlagComponent>> = artwork;
  return { default: ({ country }: { country: PhoneInputCountry }) => <CountryArtwork country={country} Flag={flags[country]} /> };
});
const PhoneNumberInputWithRef: ComponentType<ComponentProps<typeof PhoneNumberInput> & { inputRef?: Ref<HTMLInputElement> }> =
  PhoneNumberInput;

function PhoneInputContainer({ className, ...props }: ComponentProps<typeof InputGroup>) {
  return <InputGroup data-field-kind="phone-input" className={cn("gap-0 p-0", className)} {...props} />;
}

// Field resolves the submitted name on the control, so the visible formatted text gives it up to one hidden E.164 input.
function PhoneInputControl({ className, normalizationCountry, onChange, onNativeChange, submitValue, ...props }: PhoneInputControlProps) {
  return (
    <Input
      {...props}
      dir="ltr"
      className={className}
      onChange={(event) => {
        const normalizedText = normalizePhoneInputText(event.currentTarget.value, normalizationCountry);
        if (normalizedText !== event.currentTarget.value) event.currentTarget.value = normalizedText;
        onChange?.(event);
        onNativeChange?.(event);
      }}
      render={(inputProps) => {
        const name = "name" in inputProps && typeof inputProps.name === "string" ? inputProps.name : undefined;
        const disabled = "disabled" in inputProps && inputProps.disabled === true;
        return (
          <>
            <input {...inputProps} name={undefined} />
            {name ? <input type="hidden" name={name} value={submitValue ?? ""} form={props.form} disabled={disabled} /> : null}
          </>
        );
      }}
    />
  );
}

function PhoneCountrySelect({
  value,
  options,
  onChange,
  onFocus,
  onBlur,
  disabled,
  readOnly,
  "aria-label": ariaLabel = "Country",
  searchPlaceholder = "Search country…",
  searchLabel = "Search countries",
  emptyMessage,
  selectedLabel = "Selected",
  knobStyle,
}: PhoneCountrySelectProps) {
  const [open, setOpen] = useState(false);
  const ChevronDownGlyph = useSkinIcon("chevronDown", PhoneInputChevronIcon);
  const selectedOption = options.find((option) => option.value === value);
  const selectedCallingCode = value ? `+${getCountryCallingCode(value)}` : undefined;
  const accessibleLabel = selectedOption
    ? `${ariaLabel}: ${selectedOption.label}${selectedCallingCode ? ` (${selectedCallingCode})` : ""}`
    : ariaLabel;

  return (
    <InputGroupAddon data-phone-input-country="" className="h-full self-stretch p-0">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          data-control-ui="phone-input"
          data-control-family="phone-input"
          data-slot="country-trigger"
          render={<button type="button" />}
          disabled={disabled || readOnly}
          aria-label={accessibleLabel}
          onFocus={onFocus}
          onBlur={onBlur}
          className="cui-phone-input inline-flex h-full items-center justify-center"
        >
          <CountryFlag country={value} />
          <ChevronDownGlyph
            data-control-ui="phone-input"
            data-control-family="phone-input"
            className="cui-phone-input"
            data-slot="chevron"
            data-open={open ? "true" : undefined}
            aria-hidden="true"
          />
        </PopoverTrigger>
        <PopoverContent align="start" padding="none" className="w-[min(20rem,calc(100vw-2rem))]">
          <div
            data-control-ui="phone-input"
            data-control-family="phone-input"
            data-slot="root"
            className="cui-phone-input contents"
            style={knobStyle}
          >
            <Command chrome="embedded">
              <CommandInput aria-label={searchLabel} placeholder={searchPlaceholder} />
              <CommandList>
                <CommandEmpty title={emptyMessage} />
                <CommandGroup>
                  {options.map((option) => {
                    const callingCode = option.value ? `+${getCountryCallingCode(option.value)}` : "";
                    const selected = option.value === value;

                    return (
                      <CommandItem
                        key={option.value ?? "international"}
                        value={`${option.label} ${option.value ?? "international"} ${callingCode}`}
                        data-current={selected ? "" : undefined}
                        onSelect={() => {
                          onChange(option.value);
                          setOpen(false);
                        }}
                      >
                        <CountryFlag country={option.value} />
                        <span className="min-w-0 flex-1 truncate">{option.label}</span>
                        {callingCode ? (
                          <span
                            data-control-ui="phone-input"
                            data-control-family="phone-input"
                            data-slot="metadata"
                            className="cui-phone-input min-w-0"
                          >
                            {callingCode}
                          </span>
                        ) : null}
                        {selected ? <span className="sr-only">{selectedLabel}</span> : null}
                        <CountryCheck visible={selected} />
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </PopoverContent>
      </Popover>
    </InputGroupAddon>
  );
}

function CountryFlag({ country }: { country?: PhoneInputCountry }) {
  const GlobeGlyph = useSkinIcon("globe", PhoneInputGlobeIcon);
  if (!country) {
    return (
      <GlobeGlyph
        data-control-ui="phone-input"
        data-control-family="phone-input"
        data-slot="flag"
        className="cui-phone-input shrink-0"
        aria-hidden="true"
      />
    );
  }
  return (
    <Suspense
      fallback={
        <span
          aria-hidden="true"
          data-control-ui="phone-input"
          data-control-family="phone-input"
          data-slot="flag"
          className="cui-phone-input shrink-0"
        />
      }
    >
      <FlagArtwork country={country} />
    </Suspense>
  );
}

function CountryArtwork({ country, Flag }: { country: PhoneInputCountry; Flag?: FlagComponent }) {
  // empty title renders no <title>, keeping flag decorative beside country name
  return Flag ? (
    <Flag
      title=""
      aria-hidden="true"
      data-control-ui="phone-input"
      data-control-family="phone-input"
      data-slot="flag"
      className="cui-phone-input shrink-0"
    />
  ) : (
    <span data-control-ui="phone-input" data-control-family="phone-input" className="cui-phone-input" data-slot="country-code">
      {country}
    </span>
  );
}

export function PhoneInput(props: PhoneInputProps) {
  const controlled = Object.hasOwn(props, "value");
  const {
    ref,
    size = "md",
    value,
    defaultValue,
    onValueChange,
    onChange: onNativeChange,
    name,
    disabled,
    readOnly,
    className,
    style,
    defaultCountry,
    countries,
    labels,
    locales,
    countryOptionsOrder,
    onCountryChange,
    countryCallingCodeEditable = true,
    addInternationalOption = true,
    countrySearchPlaceholder,
    countrySearchLabel,
    countryEmptyMessage,
    countrySelectedLabel,
    "aria-invalid": ariaInvalid,
    "data-invalid": dataInvalid,
    ...inputProps
  } = props;
  const knobStyle = knobOverrides(style, "--cui-phone-input-");
  const [internalValue, setInternalValue] = useState<PhoneInputValue | string | undefined>(defaultValue);
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);
  const currentValue = controlled ? value : internalValue;

  function handleValueChange(nextValue?: PhoneInputValue) {
    const normalizationCountry = selectedCountry ?? (nextValue ? parsePhoneNumber(nextValue)?.country : undefined);
    const normalizedValue = normalizePhoneInputValue(nextValue, normalizationCountry);
    if (!controlled) setInternalValue(normalizedValue);
    onValueChange?.(normalizedValue);
  }

  function handleCountryChange(country?: PhoneInputCountry) {
    setSelectedCountry(country);
    onCountryChange?.(country);
  }

  return (
    <PhoneNumberInputWithRef
      {...inputProps}
      inputRef={ref}
      value={currentValue}
      onChange={handleValueChange}
      name={name}
      className={className}
      style={style}
      disabled={disabled}
      readOnly={readOnly}
      defaultCountry={defaultCountry}
      countries={countries}
      labels={labels}
      locales={locales}
      countryOptionsOrder={countryOptionsOrder}
      onCountryChange={handleCountryChange}
      international
      countryCallingCodeEditable={countryCallingCodeEditable}
      addInternationalOption={addInternationalOption}
      autoComplete={inputProps.autoComplete ?? "tel"}
      containerComponent={PhoneInputContainer}
      containerComponentProps={{
        size,
        "aria-invalid": ariaInvalid,
        "data-invalid": dataInvalid,
        "data-disabled": disabled ? "true" : undefined,
      }}
      inputComponent={PhoneInputControl}
      numberInputProps={{
        normalizationCountry: selectedCountry,
        onNativeChange,
        submitValue: currentValue,
        "aria-invalid": ariaInvalid,
        "data-invalid": dataInvalid,
      }}
      countrySelectComponent={PhoneCountrySelect}
      countrySelectProps={{
        searchPlaceholder: countrySearchPlaceholder,
        searchLabel: countrySearchLabel,
        emptyMessage: countryEmptyMessage,
        selectedLabel: countrySelectedLabel,
        knobStyle,
      }}
    />
  );
}

function PhoneInputChevronIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneInputCheckIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.5 6.5 5 9l4.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CountryCheck({ visible }: { visible: boolean }) {
  const CheckGlyph = useSkinIcon("check", PhoneInputCheckIcon);
  return (
    <span
      data-control-ui="phone-input"
      data-control-family="phone-input"
      data-slot="check"
      data-visible={visible || undefined}
      className="cui-phone-input flex shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <CheckGlyph aria-hidden="true" />
    </span>
  );
}

function PhoneInputGlobeIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M2.75 8h10.5M8 2.5c1.45 1.5 2.15 3.34 2.15 5.5S9.45 12 8 13.5C6.55 12 5.85 10.16 5.85 8S6.55 4 8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
